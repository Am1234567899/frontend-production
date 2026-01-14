import React from "react";
import { Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import InputType1 from "../Input/InputType1";
import DropdownSelect from "../../../features/dropdown/components/DropdownSelect";

function OneToManyWithoutFormik({
  dataList = [],
  onChange = () => { },
  moduleFields = [],
  title = "Endpoint",
}) {
  const handleInputChange = (rowIndex, fieldName, value) => {
    const updatedList = [...dataList];
    updatedList[rowIndex][fieldName] = value;
    onChange(updatedList);
  };

  const handleAddRow = () => {
    const lastItem = dataList[dataList.length - 1];
    const isValid = moduleFields.every((f) => {
      const value = lastItem?.[f.name];
      return value !== undefined && value !== null && value !== "";
    });

    if (!isValid) {
      toast.error(
        "Please fix errors in the last field before adding a new one."
      );
      return;
    }
    const newItem = {};
    moduleFields.forEach((f) => {
      newItem[f.name] = f.default || (f.type === "choices" ? "" : "");
    });
    onChange([...dataList, newItem]);
  };

  const handleRemoveRow = (rowIndex) => {
    const updatedList = dataList.filter((_, i) => i !== rowIndex);
    onChange(updatedList);
  };

  return (
    <div className="w-full">
      {/* Header Row */}
      <div className="flex gap-3 items-center py-2 border-b border-gray-200 dark:border-gray-700">
        <span className="text-center pl-1 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
          S No.
        </span>
        <div className="flex flex-wrap gap-2.5">
          {moduleFields?.map((field, index) => (
            <div
              key={index}
              className="w-[300px] pl-2.5 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide"
            >
              {field.label}
            </div>
          ))}
        </div>
        <div className="w-[60px]" />
      </div>

      {/* Data Rows */}
      <div className="w-full pl-2.5 pb-5">
        {dataList?.length > 0 && Array.isArray(dataList)
          ? dataList?.map((item, rowIndex) => (
            <div
              key={rowIndex}
              className="flex gap-3 items-start pt-2.5"
            >
              {/* Row Number */}
              <span className="w-[26px] h-[26px] border border-gray-200 dark:border-gray-700 rounded-full flex items-center justify-center text-sm text-gray-900 dark:text-gray-100">
                {rowIndex + 1}
              </span>

              {/* Fields */}
              <div className="flex flex-wrap gap-2.5">
                {moduleFields.map((field, index) => (
                  <div
                    key={index}
                    className="flex flex-col w-[300px] align-top"
                  >
                    {field.type === "text" && (
                      <InputType1
                        type="text"
                        value={item[field.name] || ""}
                        placeholder={field.placeholder}
                        onChange={(e) =>
                          handleInputChange(
                            rowIndex,
                            field.name,
                            e.target.value
                          )
                        }
                        size="sm"
                      />
                    )}
                    {field.type === "choices" && (
                      <DropdownSelect
                        placeholder={field.placeholder}
                        value={item[field.name] || ""}
                        options={field.options}
                        onChange={(value) =>
                          handleInputChange(rowIndex, field.name, value)
                        }
                        size="sm"
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1.5 pt-[3px]">
                {dataList.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveRow(rowIndex)}
                    className="cursor-pointer flex items-center text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
                {rowIndex === dataList.length - 1 && (
                  <button
                    type="button"
                    onClick={handleAddRow}
                    className="flex items-center gap-x-1 cursor-pointer text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                  >
                    <Plus size={16} />
                    <span className="text-sm font-normal">
                      Add EndPoint
                    </span>
                  </button>
                )}
              </div>
            </div>
          ))
          : null}
      </div>
    </div>
  );
}

export default OneToManyWithoutFormik;
