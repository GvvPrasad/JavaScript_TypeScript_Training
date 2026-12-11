**Loose Equality (==) and Type Coercion:** The == operator compares two values after performing type conversion when necessary. This means JavaScript may convert one or both values to a common type before comparing them.
- A special rule of loose equality treats null and undefined as equal.
- The string '1' is converted to the number 1.
- The empty array becomes an empty string, then converts to 0; false also converts to 0.
- null does not convert to 0 under the loose equality comparison rules.
- NaN is never equal to any value, including itself.



## Falsy Values
In JavaScript, a falsy value is a value that becomes false when converted into a Boolean.
| S.No. | Value | Data Type | Boolean Conversion | Explanation |
|--------|--------|-----------|-------------------|-------------|
| 1 | `false` | Boolean | `false` | Already represents false. |
| 2 | `0` | Number | `false` | Zero is considered falsy. |
| 3 | `-0` | Number | `false` | Negative zero is also falsy. |
| 4 | `0n` | BigInt | `false` | Zero in BigInt format. |
| 5 | `""` | String | `false` | An empty string is falsy. |
| 6 | `null` | Null | `false` | Represents the intentional absence of a value. |
| 7 | `undefined` | Undefined | `false` | Represents an unassigned or missing value. |
| 8 | `NaN` | Number | `false` | Represents Not-a-Number. |

---

## Truthy Values
Truthy values are values that become true when converted into Boolean
| S.No. | Value | Data Type | Boolean Conversion | Explanation |
|--------|--------|-----------|-------------------|-------------|
| 1 | `1` | Number | `true` | Non-zero number. |
| 2 | `-1` | Number | `true` | Negative non-zero number. |
| 3 | `'Hello'` | String | `true` | Non-empty string. |
| 4 | `'0'` | String | `true` | Non-empty string, even though it contains zero. |
| 5 | `'false'` | String | `true` | Non-empty string. |
| 6 | `[]` | Array | `true` | Empty arrays are objects and are truthy. |
| 7 | `{}` | Object | `true` | Empty objects are truthy. |
| 8 | `1n` | BigInt | `true` | Non-zero BigInt. |

---

