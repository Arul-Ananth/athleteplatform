import React from 'react';
import { Autocomplete, Chip, TextField } from '@mui/material';

export default function SportSelector({ value, options, onChange, label = 'Sports interests' }) {
  return (
    <Autocomplete
      multiple
      freeSolo
      value={value}
      options={options}
      onChange={(event, newValue) => onChange(newValue)}
      renderTags={(tagValue, getTagProps) =>
        tagValue.map((option, index) => (
          <Chip variant="outlined" label={option} {...getTagProps({ index })} key={option} />
        ))
      }
      renderInput={(params) => <TextField {...params} label={label} placeholder="Type a sport" />}
    />
  );
}
