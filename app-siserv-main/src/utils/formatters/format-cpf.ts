import { isValidCPF } from '../helpers/is-valid-cpf';

export function formatCpf(cpf: string | undefined): string {
  if (cpf === undefined) {
    return '';
  }

  const isValidCpf = isValidCPF(cpf);

  if (isValidCpf) {
    cpf = cpf.replace(/\D/g, '');

    cpf = cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');

    return cpf;
  }

  return '';
}
