'use client';
import { Form, FormikProvider, useFormik } from 'formik';
import { FormMaker, IFormControl } from '../../molecules/tot-form-provider/app-form';

const FormProvider = (props: IFormControl) => {
  const { fields, initialValues, validationSchema, FieldComponent, onSubmit, children, formId } = props;
  const handling = useFormik({
    enableReinitialize: true,
    initialValues,
    validationSchema,
    onSubmit,
  });
  return (
    <FormikProvider value={handling}>
      <Form
        className="formMaker"
        id={formId}
        onSubmit={e => {
          e.preventDefault();
          handling.handleSubmit();
          handling.validateOnChange;
        }}
      >
        {FieldComponent ? (
          <FieldComponent {...handling}>
            <FormMaker fields={fields} handling={handling} />
          </FieldComponent>
        ) : (
          <FormMaker fields={fields} handling={handling} />
        )}
        {children}
      </Form>
    </FormikProvider>
  );
};

export default FormProvider;
