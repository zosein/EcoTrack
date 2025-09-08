import React from 'react';
import Input from '../atoms/Input';
import Button from '../atoms/Button';
import { Filter } from 'react-feather';

const DateRangeFilter = ({ startDate, endDate, onChange, onApply, loading }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
      <div className="flex-1">
        <Input
          label="Início"
          type="date"
          value={startDate}
          onChange={(e) => onChange({ startDate: e.target.value })}
        />
      </div>
      <div className="flex-1">
        <Input
          label="Fim"
          type="date"
          value={endDate}
          onChange={(e) => onChange({ endDate: e.target.value })}
        />
      </div>
      <div className="sm:pb-2">
        <Button onClick={onApply} disabled={loading} variant="info">
          <Filter size={16} />
          Aplicar filtros
        </Button>
      </div>
    </div>
  );
};

export default DateRangeFilter;
