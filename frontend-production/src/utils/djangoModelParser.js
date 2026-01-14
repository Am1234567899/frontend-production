/**
 * Django Model Parser Utility
 * Parses Django model code and converts to field configuration
 */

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

  console.log("modelCode======>", modelCode)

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
        choicesArray.push(match[1]); // Just store the value
      }

      if (choicesArray.length > 0) {
        choicesMap[variableName] = choicesArray;
      }
    }
  }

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
        order_index: orderIndex++,
        mandatory: isMandatory,
        read_only: false,
        locked: false,
        display_default: fieldProperties.hasDefault,
        unique: fieldProperties.unique || false,
        related_model: fieldProperties.relatedModel || '',
        choices: fieldProperties.choices || [],
        maxLength: fieldProperties.maxLength || '',
      };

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
  while (j < allLines.length && !fullLine.includes(')')) {
    fullLine += ' ' + allLines[j].trim();
    j++;
  }

  const maxLengthMatch = fullLine.match(/max_length\s*=\s*(\d+)/);
  if (maxLengthMatch) {
    properties.maxLength = parseInt(maxLengthMatch[1]);
  }

  properties.blank = /blank\s*=\s*True/.test(fullLine);
  properties.null = /null\s*=\s*True/.test(fullLine);
  properties.unique = /unique\s*=\s*True/.test(fullLine);

  const choicesMatch = fullLine.match(/choices\s*=\s*([A-Z_]+)/);
  if (choicesMatch) {
    const choicesVariable = choicesMatch[1];
    if (choicesMap[choicesVariable]) {
      properties.choices = choicesMap[choicesVariable];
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
