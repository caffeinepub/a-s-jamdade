import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { JobLoanApplication, BusinessLoanApplication } from '../backend';

export function useGetJobLoanApplications() {
  const { actor, isFetching } = useActor();

  return useQuery<JobLoanApplication[]>({
    queryKey: ['jobLoanApplications'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getJobLoanApplications();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetBusinessLoanApplications() {
  const { actor, isFetching } = useActor();

  return useQuery<BusinessLoanApplication[]>({
    queryKey: ['businessLoanApplications'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBusinessLoanApplications();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitJobLoanApplication() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      applicantName: string;
      contactDetails: string;
      employmentInfo: string;
      loanAmount: bigint;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.submitJobLoanApplication(
        data.applicantName,
        data.contactDetails,
        data.employmentInfo,
        data.loanAmount
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobLoanApplications'] });
    },
  });
}

export function useSubmitBusinessLoanApplication() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      businessName: string;
      businessType: string;
      revenueDetails: string;
      loanAmount: bigint;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.submitBusinessLoanApplication(
        data.businessName,
        data.businessType,
        data.revenueDetails,
        data.loanAmount
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['businessLoanApplications'] });
    },
  });
}

export function useCheckCreditScore() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (data: { income: bigint; debt: bigint; jobHistory: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      const score = await actor.checkCreditScore(data.income, data.debt, data.jobHistory);
      return Number(score);
    },
  });
}
