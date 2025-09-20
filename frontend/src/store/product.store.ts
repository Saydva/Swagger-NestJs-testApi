import { create } from 'zustand';

type ProductProps = {
  name: string;
  description?: string;
  price: number;
};

type ProductActions = {
  setName: (name: string) => void;
  setDescription: (description: string) => void;
  setPrice: (price: number) => void;
  reset: () => void;
};

export const useProductStore = create<ProductProps & ProductActions>((set) => ({
  name: '',
  description: '',
  price: 0,
  setName: (name: string) => set(() => ({ name })),
  setDescription: (description: string) => set(() => ({ description })),
  setPrice: (price: number) => set(() => ({ price })),
  reset: () => set(() => ({ name: '', description: '', price: 0 })),
}));
