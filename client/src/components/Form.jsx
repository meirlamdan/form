import { useState } from 'react'
import { MenuItem, TextField, Button } from '@mui/material'
import * as yup from 'yup'

import formSchema from '../form-schema.json'

const initialFormValues = () => {
  const obj = {}
  formSchema.fields.forEach(field => {
    obj[field.name] = field.defaultValue || null
  })
  return obj
}

const yupValidationObject = {}
formSchema.fields.forEach(field => {
  let validator
  switch (field.type) {
    case 'text':
      validator = field.required
        ? yup.string().required('Required')
        : yup.string().notRequired()
      break
    case 'email':
      validator = yup.string().email('Invalid email').required('Required')
      break
    case 'password':
      validator = yup
        .string()
        .min(6, 'Password must be at least 6 characters')
        .required('Required')
      break
    case 'date':
      validator = yup.date().required('Required')
      break
    case 'select':
      validator = yup
        .string()
        .oneOf(field.options, 'Invalid option')
        .required('Required')
      break
    default:
      validator = yup.mixed()
  }
  yupValidationObject[field.name] = validator
})

const yupSchema = yup.object().shape(yupValidationObject)

export default function Form ({ save, saveInProgress, ref }) {
  const [formValues, setFormValues] = useState(() => initialFormValues())
  const [errors, setErrors] = useState({})
  const [showErrors, setShowErrors] = useState(false)

  const isValid = async () => {
    try {
      await yupSchema.validate(formValues, { abortEarly: false })
      return true
    } catch (err) {
      const errorsByField = {}
      err.inner.forEach(e => {
        if (!errorsByField[e.path]) {
          errorsByField[e.path] = e.message
        }
      })
      setErrors(errorsByField)
    }
    return false
  }

  async function onSubmit (e) {
    e.preventDefault()
    if ((await isValid()) === false) {
      setShowErrors(true)
      return
    }
    save(formValues)
  }

  function reset () {
    setFormValues(() => initialFormValues())
    setErrors({})
    setShowErrors(false)
  }

  async function onChange (fieldName, e) {
    const value = e.target.value
    setFormValues(prev => ({
      ...prev,
      [fieldName]: value
    }))
    if (showErrors) {
      try {
        await yupSchema.validateAt(fieldName, {
          ...formValues,
          [fieldName]: value
        })
        setErrors(prev => ({
          ...prev,
          [fieldName]: null
        }))
      } catch (err) {
        setErrors(prev => ({
          ...prev,
          [fieldName]: err.message
        }))
      }
    }
  }

  return (
    <div className='form-container'>
      {<div className='title'>{formSchema.title}</div>}
      <form ref={ref} noValidate onSubmit={onSubmit} onReset={reset}>
        <div className='fields'>
          {formSchema.fields.map(field => (
            <TextField
              size='small'
              error={!!errors[field.name]}
              helperText={errors[field.name]}
              key={field.name}
              label={field.label}
              type={field.type}
              required={field.required}
              select={field.type === 'select'}
              sx={{ minWidth: 250 }}
              onChange={e => onChange(field.name, e)}
              onBlur={e => onChange(field.name, e)}
              defaultValue={field.defaultValue}
            >
              {field.options &&
                field.options?.map(option => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
            </TextField>
          ))}
        </div>
        <div className='buttons'>
          <Button type='reset' variant='outlined'>
            Reset
          </Button>
          <Button
            type='submit'
            variant='contained'
            loading={saveInProgress}
            loadingPosition='start'
          >
            Submit
          </Button>
        </div>
      </form>
    </div>
  )
}
