/* global buffer */

import React from 'react';
import PropTypes from 'prop-types';
import {
  ClockIcon,
  SectionHeader,
  Select,
  Text,
} from '@bufferapp/components';
import {
  BreadCrumb,
} from '@bufferapp/web-components';
import style from './style.css';

const profile = buffer.data.profile;

// grab values to construct SettingsHeader text
const profileName = profile.service_username;
const profileService = profile.service;
const profileServiceType = profile.service_type;

const options = [
  'London',
  'New York',
  'San Francisco',
  'Tokyo',
];

const ScheduleSetting = () => (
  <SectionHeader>
    <span className={style.text}>
      <Text>
        Posting schedule for the <strong>{profileName}</strong>
        <span className={style.service}> {profileService} {profileServiceType}</span>
      </Text>
    </span>
    <span className={style.timezone}>
      <span className={style.timezoneItem}>
        <Text size={'small'}>Schedule Timezone:</Text>
      </span>
      <span className={style.timezoneItem}>
        <Select options={options} />
      </span>
    </span>
  </SectionHeader>
);

export default ScheduleSetting;