"use client";
import React, { useCallback, useState } from "react";
import { z } from "zod";
import { Check, Copy, Loader } from "lucide-react";
import { useForm } from "react-hook-form";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MFASchema, MFASchemaValue } from "@/lib/schema/mfa.schema";
import { toast } from "react-toastify";
import {
  GetUserSessionQueryFn,
  MFASetupQueryFn,
  VerifyMFAMutationFn,
} from "@/lib/services/auth.service";
import RevokeMfa from "./RevokeMfa";

const EnableMfa = () => {
  //const queryClient = useQueryClient();
  // const { user, refetch } = useAuthContext();
  const [showKey, setShowKey] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const { data: user, refetch: getUserSessionRefetch } =
    GetUserSessionQueryFn();

  const { data: mfaData, isLoading } = MFASetupQueryFn(isOpen);
  const { mutate: verifyMFAMuatate, isPending: verifyIspending } =
    VerifyMFAMutationFn();

  console.log("user =>", user);

  // const mfaData = data ?? ({} as mfaType);

  const form = useForm<MFASchemaValue>({
    resolver: zodResolver(MFASchema),
    defaultValues: {
      pin: "",
    },
  });

  function onSubmit(values: MFASchemaValue) {
    if (!mfaData) return;

    console.log("values =>", values, mfaData);

    /*
      {
      "message": "Scan the QR code or use the setup key.",
      "secret": "GU5DIMK3MRMESNLLKZAFKZLZKNAWOY3MJJSTY2KIMMQSIVDXGY4A",
      "qrImageUrl": "data:image/png;base64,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"
  }
      
      */

    const data = {
      code: values?.pin,
      secretKey: mfaData?.secret,
    };
    verifyMFAMuatate(data, {
      onSuccess: (response: any) => {
        // queryClient.invalidateQueries({
        //   queryKey: ["authUser"],
        // });
        getUserSessionRefetch();
        setIsOpen(false);
        toast.success(response.message);
      },
      onError: (error: any) => {
        toast.error(error.message);
      },
    });
  }
  const onCopy = useCallback((value: string) => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  }, []);

  return (
    <div className="via-root to-root rounded-xl bg-gradient-to-r p-0.5">
      <div className="rounded-[10px] p-6">
        <div className="flex items-center gap-3">
          <span className="text-xl tracking-[-0.16px] text-slate-12 font-bold mb-1">
            Multi-Factor Authentication (MFA)
          </span>
          {user?.userPreferences?.enable2FA && (
            <span
              className="select-none whitespace-nowrap font-medium bg-green-100 text-green-500
          text-xs h-6 px-2 rounded flex flex-row items-center justify-center gap-1"
            >
              Enabled
            </span>
          )}
        </div>

        <p className="mb-6 text-sm text-[#0007149f] dark:text-gray-100 font-normal">
          Protect your account by adding an extra layer of security.
        </p>
        {user?.userPreferences?.enable2FA ? (
          <RevokeMfa />
        ) : (
          <Dialog modal open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button disabled={isLoading} className="h-[35px] text-white">
                Enable MFA
              </Button>
            </DialogTrigger>
            <DialogContent className="!gap-0">
              <DialogHeader>
                <DialogTitle className="text-[17px] text-slate-12 font-semibold">
                  Setup Multi-Factor Authentication
                </DialogTitle>
              </DialogHeader>
              <div className="">
                <p className="mt-6 text-sm text-[#0007149f] dark:text-inherit font-bold">
                  Scan the QR code
                </p>
                <span className="text-sm text-[#0007149f] dark:text-inherit font-normal">
                  Use an app like{" "}
                  <a
                    className="!text-primary underline decoration-primary decoration-1 underline-offset-2 transition duration-200 ease-in-out hover:decoration-blue-11 dark:text-current dark:decoration-slate-9 dark:hover:decoration-current "
                    rel="noopener noreferrer"
                    target="_blank"
                    href="https://support.1password.com/one-time-passwords/"
                  >
                    1Password
                  </a>{" "}
                  or{" "}
                  <a
                    className="!text-primary underline decoration-primary decoration-1 underline-offset-2 transition duration-200 ease-in-out hover:decoration-blue-11 dark:text-current dark:decoration-slate-9 dark:hover:decoration-current "
                    rel="noopener noreferrer"
                    target="_blank"
                    href="https://safety.google/authentication/"
                  >
                    Google Authenticator
                  </a>{" "}
                  to scan the QR code below.
                </span>
              </div>
              <div className="mt-4 flex flex-row items-center gap-4">
                <div className=" shrink-0 rounded-md border p-2  border-[#0009321f] dark:border-gray-600 bg-white">
                  {isLoading || !mfaData?.qrImageUrl ? (
                    <Skeleton className="w-[160px] h-[160px]" />
                  ) : (
                    <img
                      alt="QR code"
                      decoding="async"
                      src={mfaData?.qrImageUrl}
                      width="160"
                      height="160"
                      className="rounded-md"
                    />
                  )}
                </div>

                {showKey ? (
                  <div className="w-full">
                    <div
                      className="flex items-center gap-1
                              text-sm text-[#0007149f] dark:text-muted-foreground font-normal"
                    >
                      <span>Copy setup key</span>
                      <button
                        disabled={copied}
                        onClick={() => onCopy(mfaData?.qrImageUrl ?? "")}
                      >
                        {copied ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    <p className="text-sm block truncate w-[200px] text-black dark:text-muted-foreground">
                      {mfaData?.secret}
                    </p>
                  </div>
                ) : (
                  <span className="text-sm text-[#0007149f] dark:text-muted-foreground font-normal">
                    Can't scan the code?
                    <button
                      className="block text-primary transition duration-200 ease-in-out hover:underline
                   dark:text-white"
                      type="button"
                      onClick={() => setShowKey(true)}
                    >
                      View the Setup Key
                    </button>
                  </span>
                )}
              </div>

              <div className="mt-8 border-t">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="w-full mt-6 flex flex-col gap-4 "
                  >
                    <FormField
                      control={form.control}
                      name="pin"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm mb-1 text-slate-11 font-bold">
                            Then enter the code
                          </FormLabel>
                          <FormControl>
                            <InputOTP
                              className="!text-lg flex items-center"
                              maxLength={6}
                              pattern={REGEXP_ONLY_DIGITS}
                              {...field}
                              style={{ justifyContent: "center" }}
                            >
                              <InputOTPGroup>
                                <InputOTPSlot
                                  index={0}
                                  className="!w-14 !h-12 !text-lg"
                                />
                                <InputOTPSlot
                                  index={1}
                                  className="!w-14 !h-12 !text-lg"
                                />
                              </InputOTPGroup>
                              <InputOTPGroup>
                                <InputOTPSlot
                                  index={2}
                                  className="!w-14 !h-12 !text-lg"
                                />
                                <InputOTPSlot
                                  index={3}
                                  className="!w-14 !h-12 !text-lg"
                                />
                              </InputOTPGroup>
                              <InputOTPGroup>
                                <InputOTPSlot
                                  index={4}
                                  className="!w-14 !h-12 !text-lg"
                                />
                                <InputOTPSlot
                                  index={5}
                                  className="!w-14 !h-12 !text-lg"
                                />
                              </InputOTPGroup>
                            </InputOTP>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      disabled={verifyIspending}
                      className="w-full h-[40px]"
                    >
                      {verifyIspending && <Loader className="animate-spin" />}
                      Verify
                    </Button>
                  </form>
                </Form>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
};

export default EnableMfa;
