import { useFormik } from 'formik';
import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Button, Text, TouchableOpacity } from 'react-native';
import {basicSchema} from './schemas/index'

export default function Basic() {
  const [savedValues, setSavedValues] = useState({
    email: '',
    age: '',
    password: '',
    confirmPassword: '',
  });

  const formik = useFormik({
    initialValues: savedValues,
    enableReinitialize: true, // important to allow changing initialValues dynamically
    onSubmit: (values) => {
      // Save submitted values
      setSavedValues(values);

      // Clear form visually
      formik.resetForm({ values: { email: '', age: '', password: '', confirmPassword: '' } });
    },
    validationSchema: basicSchema,
  });

  console.log(formik.errors);
  

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Email"
        style={[styles.input, formik.errors.email  && formik.touched.email ? styles.errorbox : ""]}
        value={formik.values.email}
        onChangeText={formik.handleChange('email')}
        onBlur={formik.handleBlur('email')}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      {formik.errors.email && formik.touched.email && <Text style={{color:"red", fontSize:12, fontWeight:700, marginBottom:10}}>{formik.errors.email}</Text>}

      <TextInput
        placeholder="Age"
        style={[styles.input, formik.errors.age  && formik.touched.age ? styles.errorbox : ""]}
        value={formik.values.age}
        onChangeText={formik.handleChange('age')}
        onBlur={formik.handleBlur('age')}
        keyboardType="numeric"
      />

      <TextInput
        placeholder="Password"
        style={[styles.input, formik.errors.password  && formik.touched.password ? styles.errorbox : ""]}
        value={formik.values.password}
        onChangeText={formik.handleChange('password')}
        onBlur={formik.handleBlur('password')}
        secureTextEntry
      />

      <TextInput
        placeholder="Confirm Password"
        style={[styles.input, formik.errors.confirmPassword  && formik.touched.confirmPassword ? styles.errorbox : ""]}
        value={formik.values.confirmPassword}
        onChangeText={formik.handleChange('confirmPassword')}
        onBlur={formik.handleBlur('confirmPassword')}
        secureTextEntry
      />

      <Button disabled={formik.isSubmitting} title="Submit & Clear" onPress={formik.handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    marginBottom: 12,
    padding: 10,
    color: "white",

  },
  errorbox : {
    borderWidth: 3,
    borderColor: "red"
  },
});
