import React, { useState } from 'react';
import Input from '../atoms/Input';
import Select from '../atoms/Select';
import Button from '../atoms/Button';
import { CheckCircle, X } from 'react-feather';

const ConsumoForm = ({ onSubmit, onCancel, initialData = null }) => {
  const [formData, setFormData] = useState({
    type: initialData?.type || '',
    amount: initialData?.amount || '',
    unit: initialData?.unit || '',
    description: initialData?.description || '',
    date: initialData?.date || new Date().toISOString().split('T')[0]
  });

  const consumoTipos = [
    { value: 'water', label: 'Água' },
    { value: 'electricity', label: 'Energia Elétrica' },
    { value: 'transport', label: 'Transporte' },
    { value: 'waste', label: 'Resíduos' }
  ];

  
  const units = {
    // Água / water
    water: [
      { value: 'L', label: 'Litros' },
      { value: 'm3', label: 'Metros Cúbicos' },
    ],
    agua: [
      { value: 'L', label: 'Litros' },
      { value: 'm3', label: 'Metros Cúbicos' },
    ],
    // Energia / electricity
    electricity: [
      { value: 'kWh', label: 'kWh' },
      { value: 'kW', label: 'kW' },
    ],
    energia: [
      { value: 'kWh', label: 'kWh' },
      { value: 'kW', label: 'kW' },
    ],
    // Transporte / transport
    transport: [
      { value: 'km', label: 'Quilômetros' },
      { value: 'mi', label: 'Milhas' },
    ],
    transporte: [
      { value: 'km', label: 'Quilômetros' },
      { value: 'mi', label: 'Milhas' },
    ],
    // Resíduos / waste
    waste: [
      { value: 'kg', label: 'Quilogramas' },
      { value: 'g', label: 'Gramas' },
    ],
    desperdicio: [
      { value: 'kg', label: 'Quilogramas' },
      { value: 'g', label: 'Gramas' },
    ],
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      user_id: 'user123', // TODO: pegar do contexto de usuário
      amount: parseFloat(formData.amount)
    });
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
  <Select
        label="Tipo de Consumo"
        options={consumoTipos}
        value={formData.type}
        onChange={(e) => handleChange('type', e.target.value)}
        required
      />
      
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Quantidade"
          type="number"
          step="0.01"
          value={formData.amount}
          onChange={(e) => handleChange('amount', e.target.value)}
          required
        />
        
        <Select
          label="Unidade"
          placeholder={formData.type ? 'Selecione a unidade' : 'Selecione o tipo primeiro'}
          options={units[formData.type] || []}
          value={formData.unit}
          onChange={(e) => handleChange('unit', e.target.value)}
          required={!!formData.type}
          disabled={!formData.type}
        />
      </div>
      
      <Input
        label="Descrição"
        placeholder="Descreva seu consumo..."
        value={formData.description}
        onChange={(e) => handleChange('description', e.target.value)}
      />
      
      <Input
        label="Data"
        type="date"
        value={formData.date}
        onChange={(e) => handleChange('date', e.target.value)}
        required
      />
      
      <div className="flex space-x-3 pt-4">
        <Button type="submit" variant="success">
          <CheckCircle size={18} />
          {initialData ? 'Salvar alterações' : 'Adicionar consumo'}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          <X size={18} />
          Cancelar
        </Button>
      </div>
    </form>
  );
};

export default ConsumoForm;