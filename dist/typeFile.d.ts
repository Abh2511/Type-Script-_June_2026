type AddFunction = (a: number, b: number) => number;
declare let add: AddFunction;
type ID = string | number;
declare let userId: ID;
type Person = {
    username: string;
};
type Emp = {
    salary: number;
};
type Staff = Person & Emp;
declare let worker: Staff;
