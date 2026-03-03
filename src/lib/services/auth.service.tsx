import { AuthAPIEndpoint } from "@/lib/endpoint/ApiEndpoint/auth.apiendpoint";
import {
  forgotPasswordType,
  LoginType,
  mfaLoginType,
  mfaType,
  registerType,
  resetPasswordType,
  SessionResponseType,
  verifyEmailType,
  verifyMFAType,
} from "@/utils/types/auth";
import { useMutation, useQueries, useQuery } from "@tanstack/react-query";
import APIAxios from "../auth/axios";

export const RegisterMutateFn = () => {
  return useMutation({
    mutationFn: async (data: registerType) => {
      const res = await APIAxios.post(AuthAPIEndpoint.register, data);
      return res.data;
    },
  });
};

export const LoginMutateFn = () => {
  return useMutation({
    mutationFn: async (data: LoginType) => {
      const res = await APIAxios.post(AuthAPIEndpoint.login, data);
      return res.data;
    },
  });
};

export const VerifyAccountMutateFn = () => {
  return useMutation({
    mutationFn: async (data: verifyEmailType) => {
      const res = await APIAxios.post(AuthAPIEndpoint.verifyAccount, data);
      return res.data;
    },
  });
};

export const ForgotPasswordMutateFn = () => {
  return useMutation({
    mutationFn: async (data: forgotPasswordType) => {
      const res = await APIAxios.post(AuthAPIEndpoint.forgotPassword, data);
      return res.data;
    },
  });
};

export const ResetPasswordMutateFn = () => {
  return useMutation({
    mutationFn: async (data: resetPasswordType) => {
      const res = await APIAxios.post(AuthAPIEndpoint.resetPassword, data);
      return res.data;
    },
  });
};

export const LogoutMutationFn = () => {
  return useMutation({
    mutationFn: async (_: void) => {
      const res = await APIAxios.post(AuthAPIEndpoint.logout);
      return res.data;
    },
  });
};

// MFA API Handling

export const MFASetupQueryFn = (isOpen: boolean) => {
  return useQuery<mfaType>({
    queryKey: ["mfa-setup"],
    queryFn: async () => {
      const res = await APIAxios.get(AuthAPIEndpoint.MFASetup);
      return res.data;
    },
    enabled: isOpen,
    staleTime: Infinity,
  });
};

export const VerifyMFAMutationFn = () => {
  return useMutation({
    mutationFn: async (data: verifyMFAType) => {
      const res = await APIAxios.post(AuthAPIEndpoint.verifyMFA, data);
      return res.data;
    },
  });
};

export const RevokeMFAMutationFn = () => {
  return useMutation({
    mutationFn: async (nothing: null) => {
      const res = await APIAxios.put(AuthAPIEndpoint.revokeMFA);
      return res.data;
    },
  });
};

export const VerifyMFALoginMutationFn = () => {
  return useMutation({
    mutationFn: async (data: mfaLoginType) => {
      const res = await APIAxios.post(AuthAPIEndpoint.VerifyMFALogin, data);
      return res.data;
    },
  });
};

// session api handling

export const GetUserSessionQueryFn = () => {
  return useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      const res = await APIAxios.get(AuthAPIEndpoint.getUserSession);
      return res.data;
    },
    staleTime: Infinity,
  });
};

export const SessionsQueryFn = () => {
  return useQuery({
    queryKey: ["sessions"],
    queryFn: async () => {
      const res = await APIAxios.get<SessionResponseType>(
        AuthAPIEndpoint.getAllSessions,
      );
      return res.data;
    },
    staleTime: Infinity,
  });
};

export const SessionDeleteMutationFn = () => {
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await APIAxios.delete(AuthAPIEndpoint.sessionDelete(id));
      return res.data;
    },
  });
};
