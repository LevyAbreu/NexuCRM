'use client';

import { useState, useEffect, useCallback } from 'react'; // Adicionado useCallback
import { ClientData, StatusType } from '@/utils/mockData';
import Header from './clientModal/header';
import Consult from './clientModal/consult';
import Contract from './clientModal/contract';
import PosVenda from './clientModal/posvenda';
import FinanceSection from './clientModal/finance';

export interface ModalProps {
  client: ClientData | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ClientModal({ client, isOpen, onClose }: ModalProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState<ClientData | null>(null);
    const [errors, setErrors] = useState<string[]>([]);

    // --- LÓGICA DO ATALHO ESC ---
    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            window.addEventListener('keydown', handleEsc);
        }

        // Cleanup: remove o listener quando o modal fecha ou o componente desmonta
        return () => {
            window.removeEventListener('keydown', handleEsc);
        };
    }, [isOpen, onClose]);
    // ----------------------------

    const calculateStatus = (data: ClientData): StatusType => {
        const hasPosVenda = Object.values(data.posVenda).some(val => val === true);
        if (hasPosVenda) return 'Contratado';
        if (data.valorProposta && data.valorProposta > 0) return 'Em Proposta';
        return 'Em Consulta';
    };

    useEffect(() => {
        if (isOpen && client) {
            setFormData(client);
            setErrors([]);
            if (client.id === 0 || client.name === '') {
                setIsEditing(true);
            } else {
                setIsEditing(false);
            }
        } else if (!isOpen) {
            setIsEditing(false);
            setFormData(null);
            setErrors([]);
        }
    }, [client, isOpen]);

    const handleSaveValidation = () => {
        if (!formData) return;
        const newErrors: string[] = [];

        if (!formData.name?.trim()) newErrors.push('name');
        if (!formData.telefone?.trim()) newErrors.push('telefone');
        if (!formData.servico?.trim()) newErrors.push('servico');
        if (!formData.dataContato?.trim()) newErrors.push('dataContato');
        if (!formData.objetivo?.trim()) newErrors.push('objetivo');
        if (!formData.valorConsulta || Number(formData.valorConsulta) <= 0) newErrors.push('valorConsulta');

        const hasCPF = !!formData.cpf?.trim();
        const hasCNPJ = !!formData.cnpj?.trim();
        if (!hasCPF && !hasCNPJ) newErrors.push('cpf', 'cnpj');
        if (hasCNPJ && !formData.razaoSocial?.trim()) newErrors.push('razaoSocial');

        setErrors(newErrors);

        if (newErrors.length === 0) {
            const finalStatus = calculateStatus(formData);
            setFormData({ ...formData, status: finalStatus });
            setIsEditing(false);
        }
    };

    if (!isOpen || !client || !formData) return null;

    const updateFormData = (newData: ClientData) => {
        const updatedStatus = calculateStatus(newData);
        setFormData({ ...newData, status: updatedStatus });
    };

    const handleTogglePosVenda = (key: keyof typeof formData.posVenda) => {
        if (!isEditing) return;
        const updatedData = {
            ...formData,
            posVenda: { ...formData.posVenda, [key]: !formData.posVenda[key] }
        };
        updateFormData(updatedData);
    };

    const comissaoEntrada = formData.valorProposta ? formData.valorProposta * 0.20 : 0;
    const valorTotalRecebido = (formData.comissaoConsulta || 0) + comissaoEntrada;
    const totalGeralCliente = (formData.valorConsulta || 0) + (formData.valorProposta || 0);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md w-screen h-screen" onClick={onClose}>
            <div onClick={(e) => e.stopPropagation()} className="bg-card-bg border border-halli-border w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl animate-in zoom-in duration-300">
                <Header 
                    formData={formData} 
                    isEditing={isEditing} 
                    setIsEditing={setIsEditing} 
                    setFormData={updateFormData as any}
                    onClose={onClose}
                    onSave={handleSaveValidation}
                    hasError={errors.includes('name')}
                />

                <div className="p-8 space-y-12">
                    <Consult 
                        formData={formData} 
                        isEditing={isEditing} 
                        setFormData={updateFormData as any}
                        errors={errors}
                    />
                    <Contract 
                        formData={formData} 
                        isEditing={isEditing} 
                        setFormData={updateFormData as any} 
                    />
                    <FinanceSection 
                        formData={formData} 
                        totalGeralCliente={totalGeralCliente} 
                        comissaoEntrada={comissaoEntrada} 
                        valorTotalRecebido={valorTotalRecebido} 
                    />
                    <PosVenda 
                        formData={formData} 
                        isEditing={isEditing} 
                        handleTogglePosVenda={handleTogglePosVenda} 
                    />
                </div>
            </div>
        </div>
    );
}