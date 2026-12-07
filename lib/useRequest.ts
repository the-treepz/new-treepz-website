/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { LOCAL_STORAGE_KEYS } from "./constants";
import toast from "react-hot-toast";
import { APIResponse } from "./types";

export interface UseRequestOptions {
  path: string;
  payload: any;
  method?: "POST" | "GET";
  requestType?: "json" | "formData";
  toast?: "none" | "error" | "all";
  toastLoadingMessage?: string;
  toastSuccessMessage?: string;
  toastErrorMessage?: string;
  window?: Window | null;
}

let API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4200/api/";
function appendFormDataEntry(formData: FormData, key: string, value: unknown): void {
  if (value === null || value === undefined) {
    return;
  }
  if (value instanceof Blob) {
    formData.append(key, value);
    return;
  }
  if (value instanceof File) {
    formData.append(key, value);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      appendFormDataEntry(formData, `${key}[${index}]`, item);
    });
    return;
  }
  if (typeof value === "object") {
    Object.entries(value).forEach(([nestedKey, nestedValue]) => {
      appendFormDataEntry(formData, `${key}[${nestedKey}]`, nestedValue);
    });
    return;
  }
  formData.append(key, String(value));
}

function toQueryParamValue(value: unknown): string | null {
  if (value === null || value === undefined) {
    return null;
  }
  if (typeof value === "object") {
    try {
      return encodeURIComponent(JSON.stringify(value));
    } catch {
      return null;
    }
  }
  return encodeURIComponent(String(value));
}

export function request(options: UseRequestOptions): Promise<APIResponse> {
  if (options?.window && options.window?.location && options.window !== null) {
    if (options.window.location.origin?.includes("192")) {
      const split = options.window.location.origin.split(":");
      API_BASE_URL = `${String(options.window.location.origin).replace(split[split.length - 1].toString(), "4100/v1.0/")}`;
    }
  }
  let url = `${API_BASE_URL}${options.path ?? ""}`;

  const method = options.method ?? "POST";
  const toastMode = options?.toast ?? "error" as UseRequestOptions["toast"];
  const token =
    typeof window === "undefined"
      ? null
      : window.localStorage.getItem(LOCAL_STORAGE_KEYS.token);
  const headers: Record<string, string> = {
    accept: "application/json",
  };

  if (options.requestType === "json") {
    headers["content-type"] = "application/json";
  }
  if (token) {
    headers["Authorization"] = `Bearer ${String(token).replace(/"/g, "")}`;
  }

  let body: FormData | string | undefined;
  if (options.requestType === "json") {
    body = JSON.stringify(options.payload);
  } else {
    const formData = new FormData();
    Object.keys(options.payload).forEach((key) => {
      appendFormDataEntry(formData, key, options.payload[key]);
    });
    body = formData;
  }

  if (method === "GET") {
    body = undefined;
    const params: string[] = [];
    Object.keys(options.payload).forEach((key) => {
      const value = toQueryParamValue(options.payload[key]);
      if (value !== null) {
        params.push(`${encodeURIComponent(key)}=${value}`);
      }
    });
    if (params.length) {
      const separator = url.includes("?") ? "&" : "?";
      url += `${separator}${params.join("&")}`;
    }
  }

  return new Promise<APIResponse>((resolve, reject) => {
    const loadingToastId =
      toastMode !== "none" && options?.toastLoadingMessage
        ? toast?.loading(options?.toastLoadingMessage)
        : null;
    fetch(url, {
      method,
      headers,
      body,
      cache: "no-store",
    }).then((response)=>response.json()).then((res) => {
      if (loadingToastId) {
        toast.dismiss(loadingToastId);
      }
        
      if (toastMode === "all") {
        const successMessage = options.toastSuccessMessage || res.message;
        if (successMessage) {
          if(!res.status)
        {
          toast.error(successMessage);
        }else{
          toast.success(successMessage);
        }
        }
      }else if (toastMode !== "none") {
        if(!res.status)
        {
          toast.error(
            options.toastErrorMessage || res.message || "Request failed."
          );
        }else{
          toast.success(
            options.toastSuccessMessage || res.message || "Request successful."
          );
        }
      } 

      if (res?.status && res?.data && (res.data as any).accessToken) {
        if (typeof window !== "undefined") {
          window.localStorage.setItem(
            LOCAL_STORAGE_KEYS.token,
            JSON.stringify((res.data as any).accessToken)
          );
        }
      }
      
      resolve(res as APIResponse);
    }).catch((error: unknown) => {
        if (loadingToastId) {
          toast.dismiss(loadingToastId);
        }
        if (toastMode !== "none") {
          toast.error(
            options.toastErrorMessage || "Network error. Please try again."
          );
        }
        reject(error);
      });
  });
}



export const useRequest = {
  call: request
};

export const ShowMessage = (
  message: string,
  type: "success" | "error"
): void => {
  toast[type](message);
};
