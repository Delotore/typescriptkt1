import { visa } from "./visa";
import { borderGuard } from "./borderguard";

const visa1 = new visa("Арстоцка", true, 2024);
const visa2 = new visa("Орбистан", true, 2020);
const visa3 = new visa("США", true, 2024);
const visa4 = new visa("Арстоцка", false, 2024);

const guard1 = new borderGuard(visa1);
const guard2 = new borderGuard(visa2);
const guard3 = new borderGuard(visa3);
const guard4 = new borderGuard(visa4);

console.log(`Visa1 - ${guard1.CheckVisa()}`);
console.log(`Visa2 - ${guard2.CheckVisa()}`);
console.log(`Visa3 - ${guard3.CheckVisa()}`);
console.log(`Visa4 - ${guard4.CheckVisa()}`);
