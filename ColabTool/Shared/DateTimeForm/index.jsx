import React from 'react';
import { Field, reduxForm } from 'redux-form';
import InputDate from '@bufferapp/components/InputDate';


const DateTimeForm = () =>
  <form>
    <Field name={'date'} component={InputDate} />
  </form>;

export default reduxForm({
  form: 'date-time',
})(DateTimeForm);
