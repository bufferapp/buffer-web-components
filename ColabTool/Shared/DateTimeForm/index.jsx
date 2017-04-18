import React from 'react';
import { Field, reduxForm } from 'redux-form';
import InputDate from '@bufferapp/components/InputDate';
import InputTime from '@bufferapp/components/InputTime';
import { Button } from '@bufferapp/components';
import styles from './style.css';


const DateTimeForm = () =>
  <form>
    <div>
      <Field name={'date'} component={InputDate} />
    </div>
    <div className={styles.time}>
      <Field name={'time'} component={InputTime} />
    </div>
    <div className={styles.submitButton}>
      <Button>Schedule</Button>
    </div>
  </form>;

export default reduxForm({
  form: 'date-time',
})(DateTimeForm);
