# How do Generics allow you to build reusable components and functions that stay strictly typed regardless of the data structures passed in?

টাইপস্ক্রিপ্টে Generics এমন একটি ফিচার যা reusable এবং flexible কোড লিখতে সাহায্য করে, কিন্তু একই সাথে টাইপ সেফটিও বজায় রাখে। সাধারণভাবে বলা যায়, Generics এমন একটি ব্যবস্থা যেখানে একই ফাংশন, ক্লাস বা কম্পোনেন্ট বিভিন্ন ধরনের ডাটার সাথে কাজ করতে পারে, কিন্তু প্রতিবার সঠিক টাইপ অনুসরণ করে।

জাভাস্ক্রিপ্টে আমরা প্রায়ই এমন ফাংশন লিখি যা বিভিন্ন ধরনের ডাটা নিয়ে কাজ করে। কিন্তু টাইপস্ক্রিপ্টে যদি নির্দিষ্ট টাইপ ব্যবহার করা হয়, তাহলে সেই ফাংশন শুধু একটি টাইপের জন্য সীমাবদ্ধ হয়ে যায়। এই সমস্যার সমাধানই হলো Generics।

## Why are Generics important?

## কেন Generics গুরুত্বপূর্ণ?

ধরুন আমরা এমন একটি ফাংশন তৈরি করতে চাই যা যেকোনো ধরনের ডাটা রিটার্ন করবে।

```
function getData(data: string): string {
    return data;
}
```

এখানে ফাংশনটি শুধুমাত্র string টাইপের ডাটা গ্রহণ করতে পারবে।

```
getData("Hello"); // correct
getData(100); // error
```

খন যদি number, boolean বা object পাঠাতে চাই তাহলে প্রতিবার আলাদা ফাংশন লিখতে হবে। এতে কোড repetitive হয়ে যায় এবং maintain করা কঠিন হয়।

এই সমস্যার সমাধানের জন্য Generics ব্যবহার করা হয়।

## How Generics make code reusable?

## Generics কিভাবে reusable কোড তৈরি করে?

```
function getData<T>(data: T): T {
    return data;
}
```

এখানে <T> হলো একটি generic type parameter। এটি একটি placeholder এর মতো কাজ করছে। অর্থাৎ T পরে যেকোনো টাইপ ধারণ করতে পারবে।

এখন এই একই ফাংশন বিভিন্ন ধরনের ডাটার জন্য ব্যবহার করা যাবে।

```
getData<string>("Hello");
getData<number>(100);
getData<boolean>(true);
```

এখানে একই ফাংশন তিন ধরনের ডাটা নিয়ে কাজ করছে, কিন্তু প্রতিবার টাইপ সেফটি ঠিক থাকছে।

## How Generics maintain strict typing?

## Generics কিভাবে strict typing বজায় রাখে?

Generics এর সবচেয়ে বড় সুবিধা হলো এটি dynamic টাইপ ধারন করে।

```
function identity<T>(value: T): T {
    return value;
}

const result = identity<string>("TypeScript");
```

এখানে result এর টাইপ automatically string হয়ে যাবে। যদি ভুল টাইপ ব্যবহার করা হয় তাহলে compiler সাথে সাথে error দেখাবে।

```
identity<number>("Hello");
```

উপরের কোডে number expected ছিল কিন্তু string পাঠানো হয়েছে, তাই TypeScript compile time এ error দিবে।

অর্থাৎ Generics reusable কোড তৈরি করলেও টাইপ সেফটি প্রদান করে।

## Generics with Array

```
function getFirstElement<T>(arr: T[]): T {
    return arr[0];
}

getFirstElement<number>([1, 2, 3]);
getFirstElement<string>(["a", "b", "c"]);
```

এই ফাংশন যেকোনো টাইপের array নিয়ে কাজ করতে পারবে।

## Conclusion

Generics টাইপস্ক্রিপ্টের একটি powerful feature যা reusable এবং scalable কোড লেখার সুযোগ দেয়। এটি একই ফাংশন বা কম্পোনেন্টকে বিভিন্ন ধরনের ডাটা নিয়ে কাজ করার ক্ষমতা দেয়, কিন্তু প্রতিবার strict typing বজায় রাখে।
