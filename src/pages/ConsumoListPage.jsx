import React, { useState } from 'react';
import Header from '../organisms/Header';
import ConsumoList from '../organisms/ConsumoList';
import ConsumoForm from '../molecules/ConsumoForm';
import Card from '../atoms/Card';
import { Plus } from 'react-feather';
import { useConsumo } from '../hooks/useConsumo';
import toast from 'react-hot-toast';

const ConsumoListPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingConsumo, setEditingConsumo] = useState(null);
  const { consumos, loading, createConsumo, updateConsumo, deleteConsumo } = useConsumo('user123');

  const handleAddConsumo = async (consumoData) => {
    try {
      await createConsumo(consumoData);
      setShowForm(false);
  toast.success('Consumo adicionado com sucesso');
    } catch (error) {
      console.error('Erro ao adicionar consumo:', error);
    }
  };

  const handleUpdateConsumo = async (consumoData) => {
    try {
      await updateConsumo(editingConsumo.id, consumoData);
      setEditingConsumo(null);
  toast.success('Consumo atualizado com sucesso');
    } catch (error) {
      console.error('Erro ao atualizar consumo:', error);
    }
  };

  const handleDeleteConsumption = async (consumptionId) => {
    if (window.confirm('Tem certeza que deseja excluir este consumo?')) {
      try {
        await deleteConsumo(consumptionId);
  toast.success('Consumo excluído com sucesso');
      } catch (error) {
        console.error('Erro ao excluir consumo:', error);
      }
    }
  };

  const handleEdit = (consumo) => {
    setEditingConsumo(consumo);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingConsumo(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Meus Consumos"
        subtitle="Registre e acompanhe seus hábitos sustentáveis"
        actions={[
          {
            label: "Adicionar Consumo",
            variant: "success",
            icon: <Plus size={16} />,
            onClick: () => setShowForm(true)
          }
        ]}
      />
      
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {showForm && (
          <div className="mb-8">
            <Card title="Adicionar Novo Consumo">
              <ConsumoForm
                onSubmit={handleAddConsumo}
                onCancel={handleCancel}
              />
            </Card>
          </div>
        )}
        
        {editingConsumo && (
          <div className="mb-8">
            <Card title="Editar Consumo">
              <ConsumoForm
                initialData={editingConsumo}
                onSubmit={handleUpdateConsumo}
                onCancel={handleCancel}
              />
            </Card>
          </div>
        )}
        
        <ConsumoList
          consumos={consumos}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDeleteConsumption}
        />
      </main>
    </div>
  );
};

export default ConsumoListPage;