import React from 'react';
import ConsumoCard from '../molecules/ConsumoCard';
import { PlusCircle } from 'react-feather';
import { motion, AnimatePresence } from 'framer-motion';

const ConsumoList = ({ consumos, onEdit, onDelete, loading = false }) => {
  if (loading) {
    return (
      <div className="space-y-5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm p-5 animate-pulse">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-gray-200"></div>
              <div className="flex-1 ml-4">
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (consumos.length === 0) {
    return (
      <div className="text-center py-12 sm:py-16 px-4 border-2 border-dashed border-gray-300 rounded-xl">
        <div className="mx-auto h-12 w-12 text-gray-400">
          <PlusCircle size={48} />
        </div>
        <h3 className="mt-4 text-lg font-medium text-gray-900">Nenhum consumo registrado</h3>
        <p className="mt-1 text-sm text-gray-500">Comece a monitorar seu impacto ambiental.</p>
      </div>
    );
  }

  return (
    <AnimatePresence>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {consumos.map((consumo) => (
          <motion.div
            key={consumo.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <ConsumoCard
              consumo={consumo}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </motion.div>
        ))}
      </div>
    </AnimatePresence>
  );
};

export default ConsumoList;
