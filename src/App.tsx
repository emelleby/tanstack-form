import { z } from 'zod';
import useAppForm from './utils/useAppForm';
import { formOpts } from './utils/formOpts';

const registerSchema = z.object({
  email: z.string().email('An email is required'),
  fullname: z.string().min(3, 'Must be up to 3 letters'),
  age: z.number().min(13, 'You must be 13+ to register'),
  username: z.string().min(3, 'Must be up to 3 letters'),
  password: z.string().min(8, 'Must be up to 8 characters'),
  acceptTerms: z
    .boolean()
    .refine((value) => value, 'You must accept the terms to continue'),
});

function App() {
  const form = useAppForm({
    ...formOpts,
    validators: {
      onSubmit: registerSchema,
    },
    onSubmit: ({ value }) => {
      alert(JSON.stringify(value, null, 4));
    },
  });
  return (
    <main className="mx-auto px-5 max-w-xl">
      <h1 className="font-semibold my-6 text-xl">Register Form</h1>
      <form
        method="post"
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
      >
        <form.AppField
          name="fullname"
          children={(field) => (
            <field.TextField label="Full Name" inputType="text" />
          )}
        />
        <form.AppField
          name="email"
          children={(field) => (
            <field.TextField label="Email" inputType="email" />
          )}
        />
        <form.AppField
          name="age"
          children={(field) => (
            <field.TextField label="Age" inputType="number" />
          )}
        />
        <form.AppField
          name="username"
          children={(field) => (
            <field.TextField label="Username" inputType="text" />
          )}
        />
        <form.AppField
          name="password"
          children={(field) => (
            <field.TextField label="Password" inputType="password" />
          )}
        />
        <form.AppField
          name="acceptTerms"
          children={(field) => (
            <field.CheckField label="I accept all terms and conditions" />
          )}
        />
        <button
          type="submit"
          className="block text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-auto px-5 py-2.5 text-center cursor-pointer"
        >
          Submit
        </button>
      </form>
    </main>
  );
}
export default App;
