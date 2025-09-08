import React, { useState, useRef, useEffect } from 'react';
import Card from '../atoms/Card';
import Badge from '../atoms/Badge';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Droplet, Zap, Truck, Trash2, MoreVertical, Edit2 } from 'react-feather';

const ConsumoCard = ({ consumo, onEdit, onDelete }) => {
  const typeInfoMap = {
    water: { label: 'Água', color: 'info', icon: <Droplet size={20} />, bg: 'bg-sky-100', text: 'text-sky-600' },
    electricity: { label: 'Energia', color: 'warning', icon: <Zap size={20} />, bg: 'bg-yellow-100', text: 'text-yellow-600' },
    transport: { label: 'Transporte', color: 'default', icon: <Truck size={20} />, bg: 'bg-gray-100', text: 'text-gray-600' },
    waste: { label: 'Resíduos', color: 'danger', icon: <Trash2 size={20} />, bg: 'bg-red-100', text: 'text-red-600' }
  };

  const typeInfo = typeInfoMap[consumo.type] || { label: consumo.type, color: 'default', icon: '📊', bg: 'bg-gray-100', text: 'text-gray-600' };

  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [open]);

  return (
  <Card className="p-0 overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="p-5 flex items-center">
  <div className={`flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full ${typeInfo.bg} ${typeInfo.text} dark:bg-opacity-40`}>
          {typeInfo.icon}
        </div>
        <div className="flex-1 ml-4">
          <div className="flex items-center justify-between">
            <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {consumo.amount} <span className="text-base font-normal text-gray-500">{consumo.unit}</span>
            </p>
            <Badge variant={typeInfo.color}>{typeInfo.label}</Badge>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {format(new Date(consumo.date), "dd 'de' MMMM, yyyy", { locale: ptBR })}
          </p>
        </div>
        <div className="ml-4 relative" ref={menuRef}>
          <button aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="p-2 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800">
            <MoreVertical size={20} />
          </button>
          {open && (
            <div role="menu" className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-lg py-1 z-10">
              <button
                role="menuitem"
                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-2"
                onClick={() => { setOpen(false); onEdit?.(consumo); }}
              >
                <Edit2 size={16} /> Editar
              </button>
              <button
                role="menuitem"
                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 text-red-600 flex items-center gap-2"
                onClick={() => { setOpen(false); onDelete?.(consumo.id); }}
              >
                <Trash2 size={16} /> Excluir
              </button>
            </div>
          )}
        </div>
      </div>
      {consumo.description && (
        <div className="px-5 pb-5 border-t border-gray-100 dark:border-gray-800 pt-4">
          <p className="text-sm text-gray-600 dark:text-gray-300">{consumo.description}</p>
        </div>
      )}
    </Card>
  );
};

export default ConsumoCard;
