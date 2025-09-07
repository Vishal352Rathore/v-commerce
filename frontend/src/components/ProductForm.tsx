"use client"

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

interface ProductFormValues {
  name: string;
  price: number;
  quantity: number;
}

interface Props {
  initialValues: ProductFormValues;
  onSubmit: (values: ProductFormValues) => Promise<void>;
}

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  price: Yup.number().required("Price is required").positive(),
  quantity: Yup.number().required("Stock is required").min(0),
});

export default function ProductForm({ initialValues, onSubmit }: Props) {
  return (
    <Formik
      initialValues={initialValues}
      enableReinitialize
      validationSchema={validationSchema}
      onSubmit={async (values, { setSubmitting }) => {
        await onSubmit(values);
        setSubmitting(false);
      }}
    >
      {({ isSubmitting }) => (
        <Form className="flex flex-col gap-4 max-w-md">
          <div>
            <label className="block">Name</label>
            <Field name="name" className="border p-2 rounded w-full" />
            <ErrorMessage
              name="name"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          <div>
            <label className="block">Price</label>
            <Field
              type="number"
              name="price"
              className="border p-2 rounded w-full"
            />
            <ErrorMessage
              name="price"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          <div>
            <label className="block">Stock</label>
            <Field
              type="number"
              name="quantity"
              className="border p-2 rounded w-full"
            />
            <ErrorMessage
              name="quantity"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-2 bg-green-600 text-white rounded cursor-pointer"
          >
            {isSubmitting ? "Saving..." : "Save"}
          </button>
        </Form>
      )}
    </Formik>
  );
}
