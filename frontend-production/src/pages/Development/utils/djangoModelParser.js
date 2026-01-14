
const djangoFieldTypeMap = {
  CharField: 'text',
  TextField: 'textarea',
  ForeignKey: 'related_field',
  OneToOneField: 'related_field',
  ManyToManyField: 'related_field_multiselect',
  BooleanField: 'boolean',
  DateField: 'date',
  DateTimeField: 'date_time',
  IntegerField: 'number',
  PositiveIntegerField: 'number',
  BigIntegerField: 'number',
  SmallIntegerField: 'number',
  FloatField: 'float',
  DecimalField: 'float',
  EmailField: 'email',
  ImageField: 'image_file',
  FileField: 'file',
  JSONField: 'json',
  URLField: 'text',
  SlugField: 'text',
  UUIDField: 'text',
  TimeField: 'text',
  DurationField: 'text',
};

const parseChoices = (modelCode) => {
  const choicesMap = {};
  const lines = modelCode.split('\n');

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    const choicesMatch = line.match(/^([A-Z_]+)\s*=\s*\[/);

    if (choicesMatch) {
      const variableName = choicesMatch[1];
      const choicesArray = [];
      let j = i;
      let choicesContent = '';

      while (j < lines.length) {
        choicesContent += lines[j];
        if (lines[j].includes(']')) {
          break;
        }
        j++;
      }

      const tupleMatches = choicesContent.matchAll(/\(\s*['"](.*?)['"],\s*['"](.*?)['"]\s*\)/g);
      for (const match of tupleMatches) {
        choicesArray.push({
          id: choicesArray.length + 1,
          value: match[1],
          label: match[2],
        });
      }

      if (choicesArray.length > 0) {
        choicesMap[variableName] = choicesArray;
        console.log('📦 parseChoices - Found CHOICES variable:', variableName, 'with', choicesArray.length, 'options:', choicesArray);
      }
    }
  }

  console.log('📦 parseChoices - Final choicesMap:', choicesMap);
  return choicesMap;
};

export const parseDjangoModel = (modelCode) => {
  if (!modelCode || typeof modelCode !== 'string') {
    throw new Error('Invalid model code provided');
  }

  const choicesMap = parseChoices(modelCode);
  const groupedFields = {
    'One to One': [],
    'One to Many': [],
    'Many to Many': [],
  };

  const lines = modelCode.split('\n');
  let currentRelationType = 'One to One';
  let orderIndex = 1;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Detect relation type from comments
    if (line.startsWith('#')) {
      const lowerLine = line.toLowerCase();
      if (lowerLine.includes('onetoone') || lowerLine.includes('one to one')) {
        currentRelationType = 'One to One';
        orderIndex = 1;
        continue;
      } else if (lowerLine.includes('onetomany') || lowerLine.includes('one to many')) {
        currentRelationType = 'One to Many';
        orderIndex = 1;
        continue;
      } else if (lowerLine.includes('manytomany') || lowerLine.includes('many to many')) {
        currentRelationType = 'Many to Many';
        orderIndex = 1;
        continue;
      }
      continue;
    }

    // Skip empty lines and class definitions
    if (!line || line.startsWith('class ') || line.startsWith('def ') || line.startsWith('@')) {
      continue;
    }

    // Match field definitions
    const fieldMatch = line.match(/^(\w+)\s*=\s*models\.(\w+)\(/);
    if (fieldMatch) {
      const fieldName = fieldMatch[1];
      const djangoFieldType = fieldMatch[2];

      if (fieldName === 'Meta' || fieldName === 'objects' || fieldName === 'DoesNotExist') {
        continue;
      }

      let frontendFieldType = djangoFieldTypeMap[djangoFieldType] || 'text';
      const fieldProperties = extractFieldProperties(line, lines, i, choicesMap);

      // Override to choices if choices exist
      if (fieldProperties.choices && Array.isArray(fieldProperties.choices) && fieldProperties.choices.length > 0) {
        frontendFieldType = 'choices';
      }

      const displayName = generateDisplayName(fieldName);
      const isMandatory = determineMandatory(fieldProperties);

      const fieldConfig = {
        field_name: fieldName,
        display_name: displayName,
        field_type: frontendFieldType,
        form_order_index: orderIndex++,
        mandatory: isMandatory,
        read_only: false,
        locked: false,
        display_default: fieldProperties.hasDefault,
        unique: fieldProperties.unique || false,
        related_model: fieldProperties.relatedModel || '',
        choices: fieldProperties.choices || [],
        maxLength: fieldProperties.maxLength || '',
      };

      if (fieldConfig.choices && fieldConfig.choices.length > 0) {
        console.log('🎯 parseDjangoModel - Field:', fieldName, 'has', fieldConfig.choices.length, 'choices:', fieldConfig.choices);
      }

      groupedFields[currentRelationType].push(fieldConfig);
    }
  }

  const totalFields = Object.values(groupedFields).reduce((sum, arr) => sum + arr.length, 0);
  if (totalFields === 0) {
    throw new Error('No fields found in the model code. Please check the format.');
  }

  return groupedFields;
};

const extractFieldProperties = (line, allLines, currentIndex, choicesMap = {}) => {
  const properties = {
    maxLength: null,
    blank: false,
    null: false,
    unique: false,
    choices: [],
    relatedModel: '',
    hasDefault: false,
  };

  let fullLine = line;
  let j = currentIndex + 1;

  // Count parentheses to properly find end of field definition
  // This handles multi-line choices with nested tuples
  let parenCount = 0;
  for (const char of line) {
    if (char === '(') parenCount++;
    if (char === ')') parenCount--;
  }

  // Continue collecting lines until all parentheses are closed
  while (j < allLines.length && parenCount > 0) {
    const nextLine = allLines[j].trim();
    for (const char of nextLine) {
      if (char === '(') parenCount++;
      if (char === ')') parenCount--;
    }
    fullLine += ' ' + nextLine;
    j++;
  }

  // Debug: Show collected full line for fields with choices
  if (fullLine.includes('choices')) {
    console.log('📝 extractFieldProperties - Full line collected:', fullLine);
  }

  const maxLengthMatch = fullLine.match(/max_length\s*=\s*(\d+)/);
  if (maxLengthMatch) {
    properties.maxLength = parseInt(maxLengthMatch[1]);
  }

  properties.blank = /blank\s*=\s*True/.test(fullLine);
  properties.null = /null\s*=\s*True/.test(fullLine);
  properties.unique = /unique\s*=\s*True/.test(fullLine);

  // Check for choices variable reference (e.g., choices=STATUS_CHOICES)
  const choicesVarMatch = fullLine.match(/choices\s*=\s*([A-Z_]+)(?![(\[])/);
  if (choicesVarMatch) {
    const choicesVariable = choicesVarMatch[1];
    console.log('🔍 extractFieldProperties - Found choices reference:', choicesVariable);
    if (choicesMap[choicesVariable]) {
      properties.choices = choicesMap[choicesVariable];
      console.log('✅ extractFieldProperties - Assigned choices from map:', properties.choices.length, 'options:', properties.choices);
    } else {
      console.log('❌ extractFieldProperties - Choices variable not found in choicesMap');
    }
  } else {
    // Check for inline choices (e.g., choices=[('value', 'label'), ...])
    const inlineChoicesMatch = fullLine.match(/choices\s*=\s*\[/);
    if (inlineChoicesMatch) {
      // Extract everything from choices=[ to the closing ]
      const startIndex = fullLine.indexOf('choices=');
      let bracketCount = 0;
      let choicesContent = '';
      let inChoices = false;

      for (let k = startIndex; k < fullLine.length; k++) {
        const char = fullLine[k];
        if (char === '[') {
          bracketCount++;
          inChoices = true;
        }
        if (inChoices) {
          choicesContent += char;
        }
        if (char === ']') {
          bracketCount--;
          if (bracketCount === 0) break;
        }
      }

      // Parse tuples from inline choices
      const tupleMatches = choicesContent.matchAll(/\(\s*['"](.*?)['"],\s*['"](.*?)['"]\s*\)/g);
      const choicesArray = [];
      for (const match of tupleMatches) {
        choicesArray.push({
          id: choicesArray.length + 1,
          value: match[1],
          label: match[2],
        });
      }

      if (choicesArray.length > 0) {
        properties.choices = choicesArray;
        console.log('✅ extractFieldProperties - Inline choices parsed:', choicesArray.length, 'options:', choicesArray);
      }
    }
  }

  const relatedModelMatch = fullLine.match(
    /models\.(ForeignKey|OneToOneField|ManyToManyField)\s*\(\s*['"]?(\w+)['"]?/
  );
  if (relatedModelMatch) {
    properties.relatedModel = relatedModelMatch[2];
  } else {
    const selfReferenceMatch = fullLine.match(/models\.(ForeignKey|OneToOneField|ManyToManyField)\s*\(\s*'self'/);
    if (selfReferenceMatch) {
      properties.relatedModel = 'self';
    }
  }

  const defaultMatch = fullLine.match(/default\s*=\s*([^,)]+)/);
  if (defaultMatch) {
    properties.hasDefault = true;
  }

  return properties;
};

const generateDisplayName = (fieldName) => {
  return fieldName
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const determineMandatory = (properties) => {
  if (properties.blank || properties.null || properties.hasDefault) {
    return false;
  }
  return true;
};

export const validateParsedFields = (groupedFields) => {
  if (!groupedFields || typeof groupedFields !== 'object') {
    return { valid: false, error: 'Invalid fields structure' };
  }

  const totalFields = Object.values(groupedFields).reduce((sum, arr) => sum + arr.length, 0);
  if (totalFields === 0) {
    return { valid: false, error: 'No fields found' };
  }

  for (const [relationType, fields] of Object.entries(groupedFields)) {
    if (!Array.isArray(fields)) {
      return { valid: false, error: `Invalid fields array for ${relationType}` };
    }

    for (const field of fields) {
      if (!field.field_name || !field.field_type) {
        return {
          valid: false,
          error: `Invalid field in ${relationType}: ${field.field_name || 'unknown'}`,
        };
      }
    }
  }

  return { valid: true };
};
