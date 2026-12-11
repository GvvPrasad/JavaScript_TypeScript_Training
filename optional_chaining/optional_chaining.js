// Write grade(score) returning A for 90 and above, B for 80 to 89, C for 70 to 79, otherwise F.
function grade(score) {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  return 'F';
}
console.log(grade(95), grade(85), grade(72), grade(10));


// Write dayType(day) using switch where 'sat' and 'sun' fall through to 'weekend' and others give 'weekday'
function dayType(day) {
  switch (day) {
    case 'sat':
    case 'sun':
      return 'weekend';
    default:
      return 'weekday';
  }
}
console.log(dayType('sun'), dayType('mon'));


// Write plural(n, word) that returns, for example, '1 item' and '3 items'.
function plural(n, word) {
    return n === 1 ? `${n} ${word}` : `${n} ${word}s`;
}
console.log(plural(1, 'item')); // 1 item
console.log(plural(3, 'item')); // 3 items
console.log(plural(0, 'item')); // 0 items
console.log(plural(5, 'book')); // 5 books


// Read order.customer.address.city, order.items[0].name and order.notify?.() safely from objects that may lack those parts.
/*
Question explanation: From a object retrieve the 'customer city, name of the first item in order, Call the notification function if it exists '

The challenge: The order object may not contain all these properties or methods. Your code should not crash if something is missing.

object structure
order{
    customer: {
        address:{
            city: 'Hyd'
        }
    },
    items: [{
        name:'phone'
    }],
    notify:()=>'sent'
}

Solution: use the Optional Chaining (?.) and return undefined when anything is missing  
*/
const city = order?.customer?.address?.city;
const itemName = order?.items?.[0]?.name;
const notification = order?.notify?.();
console.log(city);
console.log(itemName);
console.log(notification);

// Rewrite a function with three nested ifs as guard clauses
function discount(user, cart) {
  if (!user) return 0;
  if (!user.isMember) return 0;
  if (cart.total < 100) return 0;
  return cart.total * 0.1;
}
console.log(discount({ isMember: true }, { total: 200 }));  
console.log(discount(null, { total: 200 }));