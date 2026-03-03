"use client";
import React, { useCallback } from "react";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import { RevokeMFAMutationFn } from "@/lib/services/auth.service";
import { toast } from "react-toastify";

const RevokeMfa = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending } = RevokeMFAMutationFn();

  const handleClick = useCallback(() => {
    mutate(null, {
      onSuccess: (response: any) => {
        queryClient.invalidateQueries({
          queryKey: ["authUser"],
        });
        toast.success(response.message);
      },
      onError: (error: any) => {
        toast.error(error.message);
      },
    });
  }, []);

  return (
    <Button
      disabled={isPending}
      className="h-[35px] !text-[#c40006d3] !bg-red-100 shadow-none mr-1"
      onClick={handleClick}
    >
      {isPending && <Loader className="animate-spin" />}
      Revoke Access
    </Button>
  );
};

export default RevokeMfa;
