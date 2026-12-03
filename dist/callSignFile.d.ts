interface LoginFunction {
    (email: string, password: any): boolean;
}
declare let signin: LoginFunction;
