import { DollarSign } from "lucide-react";
import { FinanceItem } from "./functions";
import { ClientData } from "@/utils/mockData";

interface FinanceProps {
  formData: ClientData;
  totalGeralCliente: number;
  comissaoEntrada: number;
  valorTotalRecebido: number;
}

export default function FinanceSection({ formData, totalGeralCliente, comissaoEntrada, valorTotalRecebido }: FinanceProps) {
  return (
    <section className="bg-white/5 p-8 rounded-[2rem] border border-white/10">
      <h3 className="text-brand-green font-black uppercase text-xs tracking-widest mb-6 flex items-center gap-2">
        <DollarSign size={16} /> Resumo Financeiro
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <FinanceItem label="Total Cliente" value={`R$ ${totalGeralCliente.toFixed(2)}`} />
        <FinanceItem label="Comissão Consulta" value={`R$ ${formData.comissaoConsulta.toFixed(2)}`} />
        <FinanceItem label="Comissão Entrada (20%)" value={`R$ ${comissaoEntrada.toFixed(2)}`} />
        <FinanceItem label="Total Recebido" value={`R$ ${valorTotalRecebido.toFixed(2)}`} highlight />
      </div>
    </section>
  );
}