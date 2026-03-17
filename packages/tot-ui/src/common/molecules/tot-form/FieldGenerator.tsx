import { Utils } from "../../../utils";
import { ErrorMessage, Field } from "formik";
import { Label } from "../../../common/atoms";
import { FormFieldType, IFormNodeType } from "./props";
import { FormField } from "./form-field";

interface IFieldGeneratorProps {
  fields: Array<FormFieldType | IFormNodeType>;
  validationSchema: any;
  formHandler: any;
}
export const FieldGenerator = (props: IFieldGeneratorProps) => {
  const { fields, validationSchema, formHandler } = props;
  const sortedFields = fields.sort((a, b) => {
    const priorityA = a.priority ?? Number.MAX_SAFE_INTEGER;
    const priorityB = b.priority ?? Number.MAX_SAFE_INTEGER;
    return priorityA - priorityB;
  });

  function isFormNode(
    elem: FormFieldType | IFormNodeType
  ): elem is IFormNodeType {
    return "component" in elem && elem.component !== undefined;
  }

  return fields ? (
    sortedFields.map((elem, index) => {
      if (isFormNode(elem)) {
        return <div key={index}>{elem.component}</div>;
      }

      const {
        id,
        col = 6,
        className,
        label,
        name,
        placeholder,
        inputNotes,
        fieldClassName,
        type,
        onElementChange,
        ...rest
      } = elem ?? {};

      let column;
      switch (col) {
        case 2:
          column = "col-span-2";
          break;
        case 3:
          column = "col-span-3";
          break;
        case 6:
          column = "col-span-6";
      }

      return (
        <div
          key={index}
          className={`flex flex-col gap-2 mb-4 ${column} ${className}`}
        >
          {label && (
            <div className="flex items-center gap-1">
              <Label htmlFor={id || "form-elem-" + index.toString()}>
                {label}
              </Label>
              {Utils.isFieldRequired(name, validationSchema) && (
                <span className="text-danger-200 leading-0">*</span>
              )}
            </div>
          )}
          <Field
            name={name}
            as={FormField}
            placeholder={placeholder}
            type={type}
            className={`form-control ${fieldClassName}`}
            id={id || name}
            onChange={formHandler.handleChange}
            onBlur={formHandler.handleBlur}
            value={formHandler.values[name]}
            invalid={
              formHandler.touched[name] && formHandler.errors[name]
                ? true
                : undefined
            }
            onKeyUp={(e: any) => {
              if (onElementChange) onElementChange(e, formHandler.values);
            }}
            {...rest}
            formikhelper={formHandler}
          />
          {formHandler.touched[name] && formHandler.errors[name] && (
            <ErrorMessage
              name={name}
              component="small"
              className="text-danger-200"
            />
          )}
        </div>
      );
    })
  ) : (
    <></>
  );
};
