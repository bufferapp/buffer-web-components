import React, { PropTypes } from 'react';
import { Field, reduxForm } from 'redux-form';
import InputDate from '@bufferapp/components/InputDate';
import InputTime from '@bufferapp/components/InputTime';
import {
  Button,
  Text,
} from '@bufferapp/components';
import styles from './style.css';

const renderTimezoneLabel = timezoneLabel =>
  <div className={styles.timezoneLabel}>
    <Text>{timezoneLabel}</Text>
  </div>;

const DateTimeForm = ({ handleSubmit, submitting, timezoneLabel }) =>
  <form>
    <div>
      <Field name={'date'} component={InputDate} />
    </div>
    <div className={styles.time}>
      <Field name={'time'} component={InputTime} />
    </div>
    <div className={styles.submitButton}>
      <Button
        onClick={handleSubmit}
        disabled={submitting}
      >
          Schedule
      </Button>
    </div>
    { timezoneLabel ? renderTimezoneLabel(timezoneLabel) : null }
  </form>;

DateTimeForm.propTypes = {
  handleSubmit: PropTypes.func.isRequired,
  submitting: PropTypes.bool.isRequired,
  timezoneLabel: PropTypes.string,
};

// TODO: setting default to NOW will make it likely time set will expire
export default reduxForm({
  form: 'date-time',
  initialValues: {
    date: new Date(),
    time: {
      hours: (new Date()).getHours(),
      minutes: (new Date()).getMinutes(),
    },
  },
})(DateTimeForm);
