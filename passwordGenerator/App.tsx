import { StyleSheet, Text, View, TextInput, Pressable } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Yup from 'yup';
import { Formik} from 'formik';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

const App = () => {
  const passSchema = Yup.object().shape({
  passwordLength: Yup.number()
    .typeError('Password length must be a number')
    .min(4, 'Minimum 4 characters required')
    .max(16, 'Maximum 16 characters required')
    .required('Required!'),
});

  const [password, setPassword] = useState('');
  const [isPassGenerated, setIsPassGenerated] = useState(false);
  const [lowercase, setLowercase] = useState(false);
  const [uppercase, setUppercase] = useState(false);
  const [numbers, setNumbers] = useState(false);
  const [symbols, setSymbols] = useState(false);

  const generatePassword = (passwordLength : number) => {
    let characterList = ''

    const upperChar = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const lowerChar = 'abcdefghijklmnopqrstuvwxyz'
    const digits = '0123456789'
    const specialChar = '!@#$%^&*()_+-'

    if(uppercase){
      characterList += upperChar
    }
    if(lowercase){
      characterList += lowerChar
    }
    if(numbers){
      characterList += digits
    }
    if(symbols){
      characterList += specialChar
    }
    if(!characterList){
      return
    }

    const passwordResult = createPassword(characterList, passwordLength)
    setPassword(passwordResult)
    setIsPassGenerated(true)
  }

  const createPassword = (characters: string, passwordLength: number) => {
    let results = '';
    for (let i = 0; i < passwordLength; i++) {
      const characterIndex = Math.floor(Math.random() * characters.length)
      results += characters.charAt(characterIndex)
    }
    return results;
  }

  const resetPassword = () => {
    setPassword('')
    setIsPassGenerated(false)
    setLowercase(false)
    setUppercase(false)
    setNumbers(false)
    setSymbols(false)
  }

  return (
      <Formik
      initialValues={{passwordLength : '4'}}
      validationSchema={passSchema}
      onSubmit={values => {
        generatePassword(Number(values.passwordLength))
      }}
      >
        {({values, handleChange, handleBlur, errors, handleSubmit, touched}) => (
          <SafeAreaView style={styles.container}>
  <Text style={styles.heading}>Password Generator</Text>

  <View style={styles.card}>
    <Text style={styles.label}>Password Length</Text>

    <TextInput
      style={styles.input}
      value={values.passwordLength}
      onChangeText={handleChange('passwordLength')}
      onBlur={handleBlur('passwordLength')}
      keyboardType="numeric"
      placeholder="Enter length (4–16)"
      placeholderTextColor="#888"
    />
    {errors.passwordLength && touched.passwordLength && (
      <Text style={{color:'red'}}>{errors.passwordLength}</Text>
    )}

    <View style={styles.checkboxGroup}>
      <BouncyCheckbox
        size={22}
        fillColor="green"
        unFillColor="#333"
        text="Use Uppercase Letters"
        iconStyle={styles.checkboxIcon}
        textStyle={styles.checkboxText}
        isChecked={uppercase}
        onPress={(checked) => setUppercase(checked)}
        style={{marginTop: 20}}
      />

      <BouncyCheckbox
        size={22}
        fillColor="green"
        unFillColor="#333"
        text="Use Lowercase Letters"
        iconStyle={styles.checkboxIcon}
        textStyle={styles.checkboxText}
        isChecked={lowercase}
        onPress={(checked) => setLowercase(checked)}
      />

      <BouncyCheckbox
        size={22}
        fillColor="green"
        unFillColor="#333"
        text="Include Numbers"
        iconStyle={styles.checkboxIcon}
        textStyle={styles.checkboxText}
        isChecked={numbers}
        onPress={(checked) => setNumbers(checked)}
      />

      <BouncyCheckbox
        size={22}
        fillColor="green"
        unFillColor="#333"
        text="Include Symbols"
        iconStyle={styles.checkboxIcon}
        textStyle={styles.checkboxText}
        isChecked={symbols}
        onPress={(checked) => setSymbols(checked)}
      />
    </View>

    {isPassGenerated && (
      <View>
        <Text style={[styles.checkboxText,  {marginBottom: 20}]}>Password: {password}</Text>
      </View>
    )}

    <Pressable style={styles.button} onPress={handleSubmit}>
      <Text style={styles.buttonText}>Generate Password</Text>
    </Pressable>

    <Pressable style={styles.button} onPress={() => {resetPassword()}}>
      <Text style={styles.buttonText}>Reset Password</Text>
    </Pressable>
  </View>
</SafeAreaView>

        )}
      </Formik>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a', 
    padding: 20,
    justifyContent: 'center',
  },

  heading: {
    fontSize: 26,
    fontWeight: '700',
    color: '#22c55e',
    textAlign: 'center',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#020617',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },

  label: {
    color: '#cbd5f5',
    fontSize: 16,
    marginBottom: 8,
  },

  input: {
    backgroundColor: '#020617',
    borderWidth: 1,
    borderColor: '#22c55e',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: 'white',
    // marginBottom: 20,
  },

  checkboxGroup: {
    gap: 12,
    marginBottom: 20,
  },

  checkboxIcon: {
    borderColor: '#22c55e',
    borderRadius: 6,
  },

  checkboxText: {
    textDecorationLine: 'none',
    color: '#e5e7eb',
    fontSize: 15,
  },

  button: {
    backgroundColor: '#22c55e',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom:10
  },

  buttonText: {
    color: '#020617',
    fontSize: 16,
    fontWeight: '700',
  },
});

