import * as yup from 'yup';

const passRules = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{5,}$/;

export const basicSchema = yup.object().shape({
  email: yup.string().email('Enter a valid Email').required('Required'),
  age: yup.number().positive().integer().required('Required'),
  password: yup
    .string()
    .min(5)
    .matches(passRules, { message: 'Create a strong password' })
    .required('Required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Required'),
});
