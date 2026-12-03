interface Person1 {
    username: string;
}
interface Emp1 {
    salary: number;
}
type Staffe = Person1 & Emp;
declare let worker2: Staffe;
