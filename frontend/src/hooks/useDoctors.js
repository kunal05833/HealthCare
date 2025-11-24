import { useQuery } from '@tanstack/react-query';
import { doctorService } from '../services/api';

export const useDoctors = (params = {}) => {
  return useQuery({
    queryKey: ['doctors', params],
    queryFn: () => doctorService.getAll(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2
  });
};

export const useDoctor = (id) => {
  return useQuery({
    queryKey: ['doctor', id],
    queryFn: () => doctorService.getById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000 // 10 minutes
  });
};