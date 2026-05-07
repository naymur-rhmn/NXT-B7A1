# Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data? The concept of type narrowing.

টাইপস্ক্রিপ্টে any এবং unknown টাইপ দুটি সকল প্রকার ডাটা ধারন করতে পারে। কিন্তু এদের মধ্যে মূল পার্থক্য হলো any টাইপ নির্দিষ্ট ভেরিয়েবলের জন্য টাইপ চেকিং এড়িয়ে যেতে বলে এবং
unknown টাইপ নির্দেশ করে এটি যেকোন ধরনের ডাটাই হতে পারে তাই এটি ব্যাবহার করার আগে অবশ্যই এর টাইপ যাচাই করে নিতে হবে।

## Why is any labeled a "type safety hole"?

## কেন any-কে "টাইপ সেফটি হোল হিসেবে চিহ্নিত করা হয়?

যেকোন ভ্যারিয়েবল এর টাইপ any ব্যাবহার করলে টাইপস্ক্রিপ্ট সেই ভ্যারিয়েবলের জন্য টাইপ চেকিং এড়িয়ে যায়। এজন্য any টাইপে যেকোন অপারেশন চালানো যায় এবং compiler কিছুই আটকায় না।

```
let data: any = true;
data = "Hello world"; // no error as it can be "any" type
Math.round(data); // no error as it can be "any" type but it will crash on runtime
```

এখানে উপরের কোডে প্রথম লাইনে data টাইপ any যার ভ্যালু boolean, দ্বিতীয় লাইনে data ভ্যারিয়েবলের ভ্যালু boolean থেকে পরিবর্তন করে string ভ্যালু hello world ডিফাইন করা হয়েছে। এখানে compiler কোন এরর দিচ্ছে না একই ভাবে তৃতীয় লাইনেও কোন এরর দেখায় না যদিও Math.round() একটি জাভাস্ক্রিপ্ট মেথড যা কেবল নাম্বার ভ্যালু গ্রহন করে।

এখানে সমস্যা হলোঃ

- any টাইপ হওয়াতে টাইপস্ক্রিপ্ট কোনো ধরনের চেক করছে না
- কোড ভুল হলেও কম্পাইল টাইমএ ধরা পরে না
- যেকোন ধরনের ভুল কোড রানটাইমে ক্র্যাশ করতে পারে

any আসলে টাইপ সিস্টেমকে বাইপাস করে কাজ করে, এজন্যে একে type safety hole বলা হয়।

## Why is unknown the safer choice for handling unpredictable data?

## কেন unknown টাইপ অপ্রত্যাশিত ডাটা হ্যান্ডেল করার জন্য নিরাপদ?

unknown টাইপ ভ্যারিয়েবলেও যেকোনো টাইপের ডাটা রাখা যায়। কিন্তু এটি ব্যাবহার করার আগে অবশ্যই টাইপ চেক করতে হবে কারন টাইপস্ক্রিপ্ট আসলে জানেনা এটি কি টাইপের ডাটা।

```
let data: unknown = "hello";
data.toUpperCase(); // ts error: data of type unknown
```

এখানে data টাইপ unknown যার টাইপ চেক শর্ত পুরন হয়নি এজন্যে কম্পাইল টাইমে এরর দিচ্ছে।

```
let data: unknown = "hello";
if (typeof data === "string") {
    console.log(data.toUpperCase()); // no error
}
```

এখানে আমরা typeof অপারেটর এর মাধ্যমে টাইপ চেক করার মাধ্যমে unknown টাইপের শর্ত পুরন করেছি এবং কোন এরর দিছে না। টাইপ চেক শর্ত থাকায় unknown টাইপ অপ্রত্যাশিত ডাটা হ্যান্ডেল করার জন্য নিরাপদ।

## The concept of type narrowing.

## টাইপ ন্যারোয়িং এর ধারনা।

টাইপ ন্যারোয়িং মানে হলো বড় বা অজানা টাইপকে ধাপে ধাপে ছোট ও নির্দিষ্ট টাইপে নিয়ে আসা।

```
function printLength(value: unknown) {
  if (typeof value === "string") {
    console.log(value.length);
  }

  if (Array.isArray(value)) {
    console.log(value.length);
  }
}
```

এখানে printLength একটি ফাংশন যার প্যারামিটার value এবং এর টাইপ unknown. এই ফাংশনের শুরুতে if কন্ডিশনে typeof অপারেটর ব্যাবহার করে ভ্যালু এর টাইপ string কিনা সেটি চেক করা হচ্ছে। এই ফাংশনের ২য় if কন্ডিশনে চেক করা হচ্ছে ফাংশনে প্রাপ্ত ভ্যালু এ্যারে কিনা।

প্রথমে value ছিল unknown. এরপর typeof চেক করার পর সেটা স্ট্রিং। এরপর array.isArray() দিয়ে চেক করার পর সেটা array. তাই বলা যায় অজানা টাইপকে ধাপে ধাপে ছোট ও নির্দিষ্ট টাইপে নিয়ে আসাকে টাইপ ন্যারোয়িং বলে।

## Conclution

সবশেষে বলা যায়, any টাইপ টাইপস্ক্রিপ্টের টাইপ সেফটি উপেক্ষা করে কাজ করে বলে এটি runtime error এর ঝুঁকি বাড়ায় এবং এজন্য একে type safety hole বলা হয়। অন্যদিকে unknown টাইপ ডাটা ব্যবহারের আগে টাইপ যাচাই করতে বাধ্য করে, ফলে কোড আরও নিরাপদ ও reliable হয়। আর type narrowing এর মাধ্যমে অজানা বা বড় টাইপকে ধাপে ধাপে নির্দিষ্ট টাইপে রূপান্তর করা যায়, যা TypeScript এ type-safe application তৈরিতে গুরুত্বপূর্ণ ভূমিকা রাখে।
