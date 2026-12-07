export interface APIResponse {
    status:boolean;
    message:string;
    code?: "SUCCESS" | "CHANGE_DEVICE" | "FAILED" | "INACTIVE" | "INVALID_ACCESS_TOKEN" | "2FA_REQUIRED" | "INVALID_OTP";
    result?:any;
    statusCode?:string;
    errorCode?:string;
    data?:any;
    pagination?:PaginationProps;
}
export interface PaginationProps {
    itemPerPage:number;
    next: boolean;
    nextPage:number;
    page:number;
    previous: boolean;
    total:number;
}

export interface DemoReply {
     messageId:string;
     subject:string;
     message:string;
     senderEmail:string;
     demoRequestId:string;
     createdAt:string;
}

