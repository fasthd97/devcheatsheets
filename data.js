// ============================================================
//  DevSheets Data — Add/edit languages here
// ============================================================

const SHEETS = [

  // ──────────────── PYTHON ────────────────
  {
    id: "python",
    lang: "python",
    title: "Python",
    icon: "🐍",
    iconBg: "#1e2a1e",
    version: "3.12",
    docsUrl: "https://docs.python.org/3/",
    accentColor: "#4caf50",
    sections: [
      {
        tag: "precedence", tagClass: "tag-precedence",
        title: "Operator Precedence (high → low)",
        type: "precedence",
        rows: [
          { level: "1", ops: "()", assoc: "–", desc: "Parentheses / grouping" },
          { level: "2", ops: "**", assoc: "R→L", desc: "Exponentiation" },
          { level: "3", ops: "+x  -x  ~x", assoc: "R→L", desc: "Unary plus, minus, bitwise NOT" },
          { level: "4", ops: "*  /  //  %", assoc: "L→R", desc: "Multiply, divide, floor-div, modulo" },
          { level: "5", ops: "+  -", assoc: "L→R", desc: "Addition, subtraction" },
          { level: "6", ops: "<<  >>", assoc: "L→R", desc: "Bitwise shifts" },
          { level: "7", ops: "&", assoc: "L→R", desc: "Bitwise AND" },
          { level: "8", ops: "^", assoc: "L→R", desc: "Bitwise XOR" },
          { level: "9", ops: "|", assoc: "L→R", desc: "Bitwise OR" },
          { level: "10", ops: "==  !=  <  >  <=  >=  is  in  not in", assoc: "–", desc: "Comparisons (chainable!)" },
          { level: "11", ops: "not", assoc: "R→L", desc: "Boolean NOT" },
          { level: "12", ops: "and", assoc: "L→R", desc: "Boolean AND" },
          { level: "13", ops: "or", assoc: "L→R", desc: "Boolean OR" },
          { level: "14", ops: ":=", assoc: "R→L", desc: "Walrus operator (assignment expr)" },
          { level: "15", ops: "lambda  if/else", assoc: "R→L", desc: "Lambda, ternary" },
        ]
      },
      {
        tag: "functions", tagClass: "tag-functions",
        title: "Built-in Functions",
        type: "table",
        rows: [
          { code: "len(x)", desc: "Length of sequence/collection", link: "https://docs.python.org/3/library/functions.html#len" },
          { code: "range(start,stop,step)", desc: "Integer range iterator", link: "https://docs.python.org/3/library/functions.html#func-range" },
          { code: "enumerate(it, start=0)", desc: "Yields (index, value) pairs", link: "https://docs.python.org/3/library/functions.html#enumerate" },
          { code: "zip(*iterables)", desc: "Pairs up elements; stops at shortest", link: "https://docs.python.org/3/library/functions.html#zip" },
          { code: "map(fn, it)", desc: "Apply fn lazily to iterable", link: "https://docs.python.org/3/library/functions.html#map" },
          { code: "filter(fn, it)", desc: "Keep items where fn(item) is True", link: "https://docs.python.org/3/library/functions.html#filter" },
          { code: "sorted(it, key=, reverse=)", desc: "Returns new sorted list", link: "https://docs.python.org/3/library/functions.html#sorted" },
          { code: "any(it) / all(it)", desc: "Short-circuit boolean tests", link: "https://docs.python.org/3/library/functions.html#any" },
          { code: "isinstance(obj, cls)", desc: "Type check (supports tuples of types)", link: "https://docs.python.org/3/library/functions.html#isinstance" },
          { code: "getattr(obj, 'attr', default)", desc: "Safe attribute access with fallback", link: "https://docs.python.org/3/library/functions.html#getattr" },
        ]
      },
      {
        tag: "stdlib", tagClass: "tag-stdlib",
        title: "Common Standard Library",
        type: "table",
        rows: [
          { code: "collections.defaultdict", desc: "Dict with auto-default factory", link: "https://docs.python.org/3/library/collections.html#collections.defaultdict" },
          { code: "collections.Counter", desc: "Count hashable items", link: "https://docs.python.org/3/library/collections.html#collections.Counter" },
          { code: "itertools.chain(*its)", desc: "Flatten iterables", link: "https://docs.python.org/3/library/itertools.html#itertools.chain" },
          { code: "itertools.product(*its)", desc: "Cartesian product", link: "https://docs.python.org/3/library/itertools.html#itertools.product" },
          { code: "functools.lru_cache(maxsize)", desc: "Memoisation decorator", link: "https://docs.python.org/3/library/functools.html#functools.lru_cache" },
          { code: "pathlib.Path", desc: "Modern file path handling", link: "https://docs.python.org/3/library/pathlib.html" },
          { code: "dataclasses.dataclass", desc: "@dataclass auto-generates __init__ etc", link: "https://docs.python.org/3/library/dataclasses.html" },
          { code: "contextlib.contextmanager", desc: "Create context managers with generators", link: "https://docs.python.org/3/library/contextlib.html" },
        ]
      },
      {
        tag: "gotchas", tagClass: "tag-gotchas",
        title: "⚠️ Classic Gotchas",
        type: "gotchas",
        items: [
          { text: "Mutable default arguments persist between calls.", code: "def f(lst=[])" },
          { text: "Integer division always returns float with /. Use // for floor division." },
          { text: "Chained comparisons work (1 < x < 10) — but don't use 'is' to compare integers (caches -5..256 only)." },
          { text: "Late binding in closures: loop variable is captured by reference.", code: "lambda: i" },
          { text: "copy() is shallow — nested mutables still share references. Use copy.deepcopy()." },
          { text: "** (exponent) binds tighter than unary -: -2**2 == -4, not 4." },
          { text: "dict insertion order is guaranteed in Python 3.7+, but set order is not." },
          { text: "x += [1] on a list mutates in-place; x = x + [1] creates a new list." },
        ]
      }
    ]
  },

  // ──────────────── JAVASCRIPT ────────────────
  {
    id: "javascript",
    lang: "javascript",
    title: "JavaScript",
    icon: "JS",
    iconBg: "#2a2510",
    version: "ES2024",
    docsUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference",
    accentColor: "#f7df1e",
    sections: [
      {
        tag: "precedence", tagClass: "tag-precedence",
        title: "Operator Precedence (high → low)",
        type: "precedence",
        rows: [
          { level: "19", ops: "()  []  .  ?.", assoc: "L→R", desc: "Grouping, member access, optional chain" },
          { level: "18", ops: "new (args)  fn()", assoc: "L→R", desc: "new with args, call" },
          { level: "17", ops: "x++  x--", assoc: "–", desc: "Postfix inc/dec" },
          { level: "16", ops: "!  ~  +x  -x  ++x  --x  typeof  void  delete  await", assoc: "R→L", desc: "Unary" },
          { level: "15", ops: "**", assoc: "R→L", desc: "Exponentiation" },
          { level: "14", ops: "*  /  %", assoc: "L→R", desc: "Multiply, divide, modulo" },
          { level: "13", ops: "+  -", assoc: "L→R", desc: "Add / subtract (+ also concatenates!)" },
          { level: "12", ops: "<<  >>  >>>", assoc: "L→R", desc: "Bitwise shifts" },
          { level: "11", ops: "<  <=  >  >=  in  instanceof", assoc: "L→R", desc: "Relational" },
          { level: "10", ops: "==  !=  ===  !==", assoc: "L→R", desc: "Equality (prefer ===)" },
          { level: "9-7", ops: "&  ^  |", assoc: "L→R", desc: "Bitwise AND, XOR, OR" },
          { level: "6-5", ops: "&&  ||  ??", assoc: "L→R", desc: "Logical AND, OR, Nullish coalescing" },
          { level: "4", ops: "? :", assoc: "R→L", desc: "Ternary" },
          { level: "3", ops: "=  +=  ??=  &&=  ||= …", assoc: "R→L", desc: "Assignment" },
          { level: "1", ops: ",", assoc: "L→R", desc: "Comma (sequence)" },
        ]
      },
      {
        tag: "functions", tagClass: "tag-functions",
        title: "Essential Array / Object Methods",
        type: "table",
        rows: [
          { code: "arr.map(fn)", desc: "New array of fn(x) for each element", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map" },
          { code: "arr.filter(fn)", desc: "New array of truthy elements", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter" },
          { code: "arr.reduce(fn, init)", desc: "Fold array to single value", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce" },
          { code: "arr.find(fn) / findIndex", desc: "First match or -1", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find" },
          { code: "arr.flat(depth) / flatMap", desc: "Flatten nested arrays", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flat" },
          { code: "arr.every(fn) / some(fn)", desc: "All / any truthy", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every" },
          { code: "Object.entries(obj)", desc: "[[key,val], …] — great for iteration", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries" },
          { code: "Object.fromEntries(pairs)", desc: "Reverse of entries", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries" },
          { code: "structuredClone(obj)", desc: "Deep clone (modern, native)", link: "https://developer.mozilla.org/en-US/docs/Web/API/structuredClone" },
          { code: "Promise.all / allSettled", desc: "Parallel async; allSettled never rejects", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all" },
        ]
      },
      {
        tag: "gotchas", tagClass: "tag-gotchas",
        title: "⚠️ Classic Gotchas",
        type: "gotchas",
        items: [
          { text: "== coerces types. null == undefined is true. Always use ===." },
          { text: "typeof null === 'object' — historical bug, will never be fixed." },
          { text: "NaN !== NaN. Use Number.isNaN() not isNaN() (isNaN coerces first)." },
          { text: "0.1 + 0.2 !== 0.3. Floating point. Use integer cents or a library for money." },
          { text: "var is function-scoped and hoisted. let/const are block-scoped — prefer them." },
          { text: "Arrow functions don't have their own 'this'. Don't use them as methods.", code: "obj.method = () => {}" },
          { text: "Array sort() defaults to lexicographic! Always pass a comparator for numbers.", code: "[10,2,1].sort()" },
          { text: "?? (nullish coalescing) only short-circuits on null/undefined. || also catches 0, '', false." },
        ]
      }
    ]
  },

  // ──────────────── TYPESCRIPT ────────────────
  {
    id: "typescript",
    lang: "typescript",
    title: "TypeScript",
    icon: "TS",
    iconBg: "#0d1a2e",
    version: "5.x",
    docsUrl: "https://www.typescriptlang.org/docs/",
    accentColor: "#3178c6",
    sections: [
      {
        tag: "types", tagClass: "tag-types",
        title: "Type Utility Cheatsheet",
        type: "table",
        rows: [
          { code: "Partial<T>", desc: "All properties optional", link: "https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" },
          { code: "Required<T>", desc: "All properties required", link: "https://www.typescriptlang.org/docs/handbook/utility-types.html#requiredtype" },
          { code: "Readonly<T>", desc: "Immutable version of T", link: "https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" },
          { code: "Pick<T, K>", desc: "Keep only specified keys", link: "https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" },
          { code: "Omit<T, K>", desc: "Remove specified keys", link: "https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" },
          { code: "Record<K, V>", desc: "Map of K keys to V values", link: "https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" },
          { code: "ReturnType<T>", desc: "Infer return type of a function", link: "https://www.typescriptlang.org/docs/handbook/utility-types.html#returntypetype" },
          { code: "Awaited<T>", desc: "Unwrap Promise type", link: "https://www.typescriptlang.org/docs/handbook/utility-types.html#awaitedtype" },
          { code: "keyof T", desc: "Union of keys of T", link: "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html" },
          { code: "T extends U ? X : Y", desc: "Conditional types", link: "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html" },
        ]
      },
      {
        tag: "gotchas", tagClass: "tag-gotchas",
        title: "⚠️ Classic Gotchas",
        type: "gotchas",
        items: [
          { text: "any disables all type checking. Use unknown instead — it forces you to narrow before use." },
          { text: "Non-null assertion (!) doesn't check at runtime. If you're wrong, you get a runtime crash.", code: "obj!.prop" },
          { text: "Type assertions (as T) lie to the compiler. Prefer type guards." },
          { text: "Enums compile to objects with reverse mappings — use string enums or 'as const' objects to avoid surprises." },
          { text: "interface and type are mostly interchangeable, but interfaces are open (mergeable), types are closed." },
          { text: "Structural typing means any object matching the shape satisfies the type — even if built elsewhere." },
          { text: "strictNullChecks off means null/undefined are assignable everywhere. Always enable strict mode." },
        ]
      }
    ]
  },

  // ──────────────── RUST ────────────────
  {
    id: "rust",
    lang: "rust",
    title: "Rust",
    icon: "🦀",
    iconBg: "#1e1208",
    version: "1.78",
    docsUrl: "https://doc.rust-lang.org/std/",
    accentColor: "#f74c00",
    sections: [
      {
        tag: "patterns", tagClass: "tag-patterns",
        title: "Ownership & Borrowing Patterns",
        type: "table",
        rows: [
          { code: "let x = val;", desc: "Move (transfer ownership)", link: "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html" },
          { code: "let x = &val;", desc: "Immutable borrow", link: "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html" },
          { code: "let x = &mut val;", desc: "Mutable borrow (exclusive)", link: "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html" },
          { code: "val.clone()", desc: "Explicit deep copy", link: "https://doc.rust-lang.org/std/clone/trait.Clone.html" },
          { code: "Rc<T> / Arc<T>", desc: "Shared ownership (single/multi thread)", link: "https://doc.rust-lang.org/std/rc/struct.Rc.html" },
          { code: "RefCell<T>", desc: "Interior mutability — runtime borrow check", link: "https://doc.rust-lang.org/std/cell/struct.RefCell.html" },
          { code: "Box<T>", desc: "Heap-allocated owned value", link: "https://doc.rust-lang.org/std/boxed/struct.Box.html" },
          { code: "Cow<'a, T>", desc: "Clone-on-write — borrow or own", link: "https://doc.rust-lang.org/std/borrow/enum.Cow.html" },
        ]
      },
      {
        tag: "functions", tagClass: "tag-functions",
        title: "Common Iterator / Option / Result",
        type: "table",
        rows: [
          { code: "iter.map(|x| …)", desc: "Transform elements lazily", link: "https://doc.rust-lang.org/std/iter/trait.Iterator.html#method.map" },
          { code: "iter.filter(|x| …)", desc: "Keep matching elements", link: "https://doc.rust-lang.org/std/iter/trait.Iterator.html#method.filter" },
          { code: "iter.collect::<Vec<_>>()", desc: "Materialize iterator into collection", link: "https://doc.rust-lang.org/std/iter/trait.Iterator.html#method.collect" },
          { code: "iter.fold(init, |acc, x| …)", desc: "Reduce to single value", link: "https://doc.rust-lang.org/std/iter/trait.Iterator.html#method.fold" },
          { code: "opt.unwrap_or(default)", desc: "Option → value or fallback", link: "https://doc.rust-lang.org/std/option/enum.Option.html#method.unwrap_or" },
          { code: "opt.map(|v| …)", desc: "Transform inner Option value", link: "https://doc.rust-lang.org/std/option/enum.Option.html#method.map" },
          { code: "res.unwrap_or_else(|e| …)", desc: "Result → value or handle error", link: "https://doc.rust-lang.org/std/result/enum.Result.html#method.unwrap_or_else" },
          { code: "res?", desc: "Propagate error (early return)", link: "https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html" },
        ]
      },
      {
        tag: "gotchas", tagClass: "tag-gotchas",
        title: "⚠️ Classic Gotchas",
        type: "gotchas",
        items: [
          { text: "You can't have a mutable reference while any other references exist (XOR rule)." },
          { text: "String vs &str: String is owned heap data, &str is a borrowed slice. They're not interchangeable." },
          { text: "Integer overflow panics in debug mode but wraps silently in release. Use checked_add() etc." },
          { text: "Closures capture by reference by default. Add 'move' keyword to take ownership.", code: "move ||" },
          { text: "? operator won't work unless return type is Result or Option — won't help in main() by default." },
          { text: "Trait objects (dyn Trait) require object safety — methods can't return Self or use generics." },
          { text: "Lifetimes don't change runtime behavior — they're purely for compile-time borrow checking." },
        ]
      }
    ]
  },

  // ──────────────── GO ────────────────
  {
    id: "go",
    lang: "go",
    title: "Go",
    icon: "Go",
    iconBg: "#0d2030",
    version: "1.22",
    docsUrl: "https://pkg.go.dev/std",
    accentColor: "#00add8",
    sections: [
      {
        tag: "functions", tagClass: "tag-functions",
        title: "Common Built-ins & Packages",
        type: "table",
        rows: [
          { code: "make(T, len, cap)", desc: "Create slices/maps/channels with underlying array", link: "https://pkg.go.dev/builtin#make" },
          { code: "append(slice, elems…)", desc: "Append to slice (may allocate new array!)", link: "https://pkg.go.dev/builtin#append" },
          { code: "copy(dst, src)", desc: "Copy between slices; returns n copied", link: "https://pkg.go.dev/builtin#copy" },
          { code: "delete(m, key)", desc: "Remove key from map (no-op if absent)", link: "https://pkg.go.dev/builtin#delete" },
          { code: "len() / cap()", desc: "Length / capacity of slice, map, channel", link: "https://pkg.go.dev/builtin#len" },
          { code: "fmt.Errorf(\"…%w\", err)", desc: "Wrap errors (unwrap with errors.Is/As)", link: "https://pkg.go.dev/fmt#Errorf" },
          { code: "strings.Builder", desc: "Efficient string concatenation", link: "https://pkg.go.dev/strings#Builder" },
          { code: "sync.WaitGroup", desc: "Wait for goroutines to finish", link: "https://pkg.go.dev/sync#WaitGroup" },
          { code: "context.WithTimeout", desc: "Cancellable/timeout context", link: "https://pkg.go.dev/context#WithTimeout" },
          { code: "slices.SortFunc (1.21+)", desc: "Generic slice sort", link: "https://pkg.go.dev/slices#SortFunc" },
        ]
      },
      {
        tag: "gotchas", tagClass: "tag-gotchas",
        title: "⚠️ Classic Gotchas",
        type: "gotchas",
        items: [
          { text: "Slices are views of an underlying array. Appending to a sub-slice can corrupt the original." },
          { text: "nil map reads are safe, but writing to a nil map panics." },
          { text: "Goroutine leak: always ensure goroutines can exit. Use context cancellation." },
          { text: "Loop variable capture: all goroutines in a loop share the same variable in pre-1.22.", code: "for i := range ..." },
          { text: "Interface comparison: two interface values are equal only if both type AND value match." },
          { text: "Errors are values — don't use panic for normal error paths." },
          { text: "defer runs at function return, not block end. Evaluated arguments are captured at defer time." },
          { text: "Zero value of a struct field is always well-defined — use this instead of constructor patterns." },
        ]
      }
    ]
  },

  // ──────────────── C++ ────────────────
  {
    id: "cpp",
    lang: "cpp",
    title: "C++",
    icon: "C++",
    iconBg: "#1a1030",
    version: "C++23",
    docsUrl: "https://en.cppreference.com/w/",
    accentColor: "#9b59b6",
    sections: [
      {
        tag: "precedence", tagClass: "tag-precedence",
        title: "Operator Precedence (high → low, selected)",
        type: "precedence",
        rows: [
          { level: "1", ops: "::  .  ->  []  ()", assoc: "L→R", desc: "Scope, member, subscript, call" },
          { level: "2", ops: "++x  --x  !  ~  -x  *  &  sizeof  new  delete", assoc: "R→L", desc: "Unary (prefix)" },
          { level: "3", ops: ".*  ->*", assoc: "L→R", desc: "Pointer to member" },
          { level: "4", ops: "*  /  %", assoc: "L→R", desc: "Multiplicative" },
          { level: "5", ops: "+  -", assoc: "L→R", desc: "Additive" },
          { level: "6", ops: "<<  >>", assoc: "L→R", desc: "Shifts / stream operators" },
          { level: "7", ops: "<=>", assoc: "L→R", desc: "Three-way comparison (C++20)" },
          { level: "8-9", ops: "<  <=  >  >=  ==  !=", assoc: "L→R", desc: "Relational, equality" },
          { level: "10-12", ops: "&  ^  |", assoc: "L→R", desc: "Bitwise" },
          { level: "13-14", ops: "&&  ||", assoc: "L→R", desc: "Logical" },
          { level: "15", ops: "?:", assoc: "R→L", desc: "Ternary" },
          { level: "16", ops: "=  +=  -=  …", assoc: "R→L", desc: "Assignment" },
          { level: "17", ops: ",", assoc: "L→R", desc: "Comma" },
        ]
      },
      {
        tag: "functions", tagClass: "tag-functions",
        title: "STL Essentials",
        type: "table",
        rows: [
          { code: "std::vector<T>", desc: "Dynamic array — preferred default container", link: "https://en.cppreference.com/w/cpp/container/vector" },
          { code: "std::unordered_map<K,V>", desc: "Hash map O(1) avg lookup", link: "https://en.cppreference.com/w/cpp/container/unordered_map" },
          { code: "std::sort(begin, end, cmp)", desc: "Introsort O(n log n)", link: "https://en.cppreference.com/w/cpp/algorithm/sort" },
          { code: "std::find_if(b, e, pred)", desc: "Iterator to first match", link: "https://en.cppreference.com/w/cpp/algorithm/find" },
          { code: "std::transform(b,e,out,fn)", desc: "Apply fn to range → out", link: "https://en.cppreference.com/w/cpp/algorithm/transform" },
          { code: "std::string::npos", desc: "Sentinel for 'not found' in string ops", link: "https://en.cppreference.com/w/cpp/string/basic_string/npos" },
          { code: "std::optional<T>", desc: "Nullable value without pointers (C++17)", link: "https://en.cppreference.com/w/cpp/utility/optional" },
          { code: "std::unique_ptr<T>", desc: "Exclusive ownership smart pointer", link: "https://en.cppreference.com/w/cpp/memory/unique_ptr" },
          { code: "std::shared_ptr<T>", desc: "Shared ownership via ref count", link: "https://en.cppreference.com/w/cpp/memory/shared_ptr" },
          { code: "std::span<T> (C++20)", desc: "Non-owning view of contiguous memory", link: "https://en.cppreference.com/w/cpp/container/span" },
        ]
      },
      {
        tag: "gotchas", tagClass: "tag-gotchas",
        title: "⚠️ Classic Gotchas",
        type: "gotchas",
        items: [
          { text: "Undefined behavior is real and the compiler will exploit it. Signed integer overflow is UB." },
          { text: "Iterator invalidation: inserting into vector invalidates ALL iterators/pointers to it." },
          { text: "Prefer std::string_view over const std::string& for non-owning parameters." },
          { text: "Most vexing parse: the compiler may interpret a declaration as a function prototype.", code: "MyClass obj();" },
          { text: "Rule of Five: if you define destructor/copy/move, define all five." },
          { text: "Prefer std::make_unique/make_shared over raw new to avoid leaks." },
          { text: "Narrowing conversions in brace-init {} are compile errors. Use them!" },
        ]
      }
    ]
  },

  // ──────────────── BASH ────────────────
  {
    id: "bash",
    lang: "bash",
    title: "Bash",
    icon: "$_",
    iconBg: "#0d1a0d",
    version: "5.x",
    docsUrl: "https://www.gnu.org/software/bash/manual/",
    accentColor: "#4ec94e",
    sections: [
      {
        tag: "operators", tagClass: "tag-operators",
        title: "Key Operators & Syntax",
        type: "table",
        rows: [
          { code: "cmd1 && cmd2", desc: "Run cmd2 only if cmd1 succeeds (exit 0)", link: "https://www.gnu.org/software/bash/manual/bash.html#Lists" },
          { code: "cmd1 || cmd2", desc: "Run cmd2 only if cmd1 fails", link: "https://www.gnu.org/software/bash/manual/bash.html#Lists" },
          { code: "cmd1 | cmd2", desc: "Pipe stdout of cmd1 to stdin of cmd2", link: "https://www.gnu.org/software/bash/manual/bash.html#Pipelines" },
          { code: "$(cmd)", desc: "Command substitution — capture output", link: "https://www.gnu.org/software/bash/manual/bash.html#Command-Substitution" },
          { code: "${var:-default}", desc: "Use default if var unset or empty", link: "https://www.gnu.org/software/bash/manual/bash.html#Shell-Parameter-Expansion" },
          { code: "${var:?msg}", desc: "Exit with message if var unset", link: "https://www.gnu.org/software/bash/manual/bash.html#Shell-Parameter-Expansion" },
          { code: "${#var}", desc: "Length of variable", link: "https://www.gnu.org/software/bash/manual/bash.html#Shell-Parameter-Expansion" },
          { code: "${var//old/new}", desc: "Replace all occurrences in string", link: "https://www.gnu.org/software/bash/manual/bash.html#Shell-Parameter-Expansion" },
          { code: "2>&1", desc: "Redirect stderr to stdout", link: "https://www.gnu.org/software/bash/manual/bash.html#Redirections" },
          { code: "trap 'cmd' ERR EXIT", desc: "Run command on error or exit", link: "https://www.gnu.org/software/bash/manual/bash.html#Bourne-Shell-Builtins" },
        ]
      },
      {
        tag: "gotchas", tagClass: "tag-gotchas",
        title: "⚠️ Classic Gotchas",
        type: "gotchas",
        items: [
          { text: "Always quote variables. Unquoted vars split on whitespace and glob-expand.", code: "\"$var\"" },
          { text: "set -euo pipefail at top of every script: exit on error, undefined vars, pipe failures." },
          { text: "[ ] vs [[ ]]: use [[ ]] for strings — it handles spaces and is not POSIX but is bash-safe." },
          { text: "Arithmetic: use (( )) or $(( )) for math. [ ] does not do arithmetic.", code: "(( x++ ))" },
          { text: "Spaces around = in assignment are illegal. No spaces!", code: "x=1  # OK  x = 1  # FAIL" },
          { text: "for f in *.txt reads files correctly only if you quote and use globs, not ls." },
          { text: "cd && rm -rf is safer than cd /path; rm -rf in case cd fails." },
        ]
      }
    ]
  },

  // ──────────────── SQL ────────────────
  {
    id: "sql",
    lang: "sql",
    title: "SQL",
    icon: "SQL",
    iconBg: "#1a1420",
    version: "ANSI / Postgres",
    docsUrl: "https://www.postgresql.org/docs/current/",
    accentColor: "#e67e22",
    sections: [
      {
        tag: "functions", tagClass: "tag-functions",
        title: "Essential Functions & Clauses",
        type: "table",
        rows: [
          { code: "COALESCE(a, b, c)", desc: "First non-NULL value", link: "https://www.postgresql.org/docs/current/functions-conditional.html" },
          { code: "NULLIF(a, b)", desc: "NULL if a = b (avoid division by zero)", link: "https://www.postgresql.org/docs/current/functions-conditional.html" },
          { code: "ROW_NUMBER() OVER (...)", desc: "Window function — sequential rank", link: "https://www.postgresql.org/docs/current/functions-window.html" },
          { code: "LAG(col, n) / LEAD(col, n)", desc: "Access previous/next row in window", link: "https://www.postgresql.org/docs/current/functions-window.html" },
          { code: "STRING_AGG(col, ',')", desc: "Concatenate group values into string", link: "https://www.postgresql.org/docs/current/functions-aggregate.html" },
          { code: "DATE_TRUNC('month', ts)", desc: "Truncate timestamp to period", link: "https://www.postgresql.org/docs/current/functions-datetime.html" },
          { code: "EXTRACT(DOW FROM ts)", desc: "Extract date part (DOW=day of week)", link: "https://www.postgresql.org/docs/current/functions-datetime.html" },
          { code: "WITH cte AS (...)", desc: "Common Table Expression for readability", link: "https://www.postgresql.org/docs/current/queries-with.html" },
          { code: "EXPLAIN ANALYZE ...", desc: "Show actual execution plan + timings", link: "https://www.postgresql.org/docs/current/sql-explain.html" },
          { code: "FILTER (WHERE cond)", desc: "Conditional aggregate", link: "https://www.postgresql.org/docs/current/sql-expressions.html#SYNTAX-AGGREGATES" },
        ]
      },
      {
        tag: "precedence", tagClass: "tag-precedence",
        title: "JOIN Type Reference",
        type: "precedence",
        rows: [
          { level: "", ops: "INNER JOIN", assoc: "–", desc: "Only matching rows from both tables" },
          { level: "", ops: "LEFT JOIN", assoc: "–", desc: "All left rows + matching right (NULL if no match)" },
          { level: "", ops: "RIGHT JOIN", assoc: "–", desc: "All right rows + matching left (NULL if no match)" },
          { level: "", ops: "FULL OUTER JOIN", assoc: "–", desc: "All rows from both, NULLs where no match" },
          { level: "", ops: "CROSS JOIN", assoc: "–", desc: "Cartesian product — every row × every row" },
          { level: "", ops: "LATERAL JOIN", assoc: "–", desc: "Subquery can reference outer row (like a loop)" },
        ]
      },
      {
        tag: "gotchas", tagClass: "tag-gotchas",
        title: "⚠️ Classic Gotchas",
        type: "gotchas",
        items: [
          { text: "NULL ≠ NULL. Use IS NULL / IS NOT NULL. NULL in arithmetic produces NULL." },
          { text: "COUNT(*) counts rows; COUNT(col) skips NULLs. These differ on nullable columns." },
          { text: "WHERE filters before aggregation; HAVING filters after. Can't use aliases in WHERE." },
          { text: "ORDER BY without LIMIT is often meaningless — result sets are unordered by default." },
          { text: "BETWEEN is inclusive on both ends: BETWEEN 1 AND 10 includes 10." },
          { text: "Implicit type coercion in comparisons can bypass indexes. Match types exactly." },
          { text: "UPDATE without WHERE updates every row. Always test your WHERE clause with a SELECT first." },
        ]
      }
    ]
  },

  // ──────────────── JAVA ────────────────
  {
    id: "java",
    lang: "java",
    title: "Java",
    icon: "☕",
    iconBg: "#1a0d0d",
    version: "21 (LTS)",
    docsUrl: "https://docs.oracle.com/en/java/javase/21/docs/api/",
    accentColor: "#f89820",
    sections: [
      {
        tag: "functions", tagClass: "tag-functions",
        title: "Streams & Collections API",
        type: "table",
        rows: [
          { code: "stream.map(Function)", desc: "Transform elements", link: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html#map(java.util.function.Function)" },
          { code: "stream.filter(Predicate)", desc: "Keep matching elements", link: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html#filter(java.util.function.Predicate)" },
          { code: "stream.collect(Collectors.toList())", desc: "Materialize stream", link: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html#collect(java.util.stream.Collector)" },
          { code: "Optional.ofNullable(val)", desc: "Wrap possibly-null value", link: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Optional.html" },
          { code: "Map.getOrDefault(k, def)", desc: "Safe map lookup with fallback", link: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html#getOrDefault(java.lang.Object,V)" },
          { code: "Map.computeIfAbsent(k, fn)", desc: "Initialize and insert if key absent", link: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html#computeIfAbsent(K,java.util.function.Function)" },
          { code: "String.formatted() (21+)", desc: "Cleaner alternative to String.format()", link: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html#formatted(java.lang.Object...)" },
          { code: "record Point(int x, int y)", desc: "Immutable data class (Java 16+)", link: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Record.html" },
        ]
      },
      {
        tag: "gotchas", tagClass: "tag-gotchas",
        title: "⚠️ Classic Gotchas",
        type: "gotchas",
        items: [
          { text: "== compares references for objects. Use .equals() for value comparison.", code: "str1 == str2" },
          { text: "Integer cache: autoboxed Integers are cached only for -128..127. == may mislead outside that." },
          { text: "NullPointerException: unboxing null primitives (Integer → int) throws NPE silently." },
          { text: "Checked exceptions must be caught or declared — they're part of the method signature." },
          { text: "ArrayList vs LinkedList: LinkedList is rarely faster. ArrayList has better cache locality." },
          { text: "String concatenation in loops builds many intermediate strings. Use StringBuilder." },
          { text: "static fields are shared across all instances — easy source of threading bugs." },
        ]
      }
    ]
  },

  // ──────────────── C ────────────────
  {
    id: "c",
    lang: "c",
    title: "C",
    icon: "C",
    iconBg: "#0d1a2a",
    version: "C17 / C23",
    docsUrl: "https://en.cppreference.com/w/c",
    accentColor: "#5b9bd5",
    sections: [
      {
        tag: "precedence", tagClass: "tag-precedence",
        title: "Operator Precedence (high → low)",
        type: "precedence",
        rows: [
          { level: "1", ops: "()  []  .  ->  x++  x--", assoc: "L→R", desc: "Call, subscript, member, postfix inc/dec" },
          { level: "2", ops: "++x  --x  +x  -x  !  ~  *  &  sizeof  (type)", assoc: "R→L", desc: "Unary: prefix inc/dec, arithmetic, logical NOT, bitwise NOT, deref, addr-of, cast" },
          { level: "3", ops: "*  /  %", assoc: "L→R", desc: "Multiplicative" },
          { level: "4", ops: "+  -", assoc: "L→R", desc: "Additive" },
          { level: "5", ops: "<<  >>", assoc: "L→R", desc: "Bitwise shifts" },
          { level: "6", ops: "<  <=  >  >=", assoc: "L→R", desc: "Relational" },
          { level: "7", ops: "==  !=", assoc: "L→R", desc: "Equality" },
          { level: "8", ops: "&", assoc: "L→R", desc: "Bitwise AND" },
          { level: "9", ops: "^", assoc: "L→R", desc: "Bitwise XOR" },
          { level: "10", ops: "|", assoc: "L→R", desc: "Bitwise OR" },
          { level: "11", ops: "&&", assoc: "L→R", desc: "Logical AND" },
          { level: "12", ops: "||", assoc: "L→R", desc: "Logical OR" },
          { level: "13", ops: "? :", assoc: "R→L", desc: "Ternary conditional" },
          { level: "14", ops: "=  +=  -=  *=  /=  %=  &=  ^=  |=  <<=  >>=", assoc: "R→L", desc: "Assignment operators" },
          { level: "15", ops: ",", assoc: "L→R", desc: "Comma (sequence)" },
        ]
      },
      {
        tag: "functions", tagClass: "tag-functions",
        title: "Essential Standard Library",
        type: "table",
        rows: [
          { code: "malloc(size) / calloc(n, size)", desc: "Heap allocate; calloc zero-initialises", link: "https://en.cppreference.com/w/c/memory/malloc" },
          { code: "realloc(ptr, new_size)", desc: "Resize heap block (may move it)", link: "https://en.cppreference.com/w/c/memory/realloc" },
          { code: "free(ptr)", desc: "Release heap memory; sets nothing to NULL", link: "https://en.cppreference.com/w/c/memory/free" },
          { code: "memcpy(dst, src, n)", desc: "Copy n bytes — regions must NOT overlap", link: "https://en.cppreference.com/w/c/string/byte/memcpy" },
          { code: "memmove(dst, src, n)", desc: "Copy n bytes — safe for overlapping regions", link: "https://en.cppreference.com/w/c/string/byte/memmove" },
          { code: "memset(ptr, val, n)", desc: "Fill n bytes with val (usually 0)", link: "https://en.cppreference.com/w/c/string/byte/memset" },
          { code: "strlen(s)", desc: "String length (excludes null terminator)", link: "https://en.cppreference.com/w/c/string/byte/strlen" },
          { code: "strncpy(dst, src, n)", desc: "Copy up to n chars; may not null-terminate!", link: "https://en.cppreference.com/w/c/string/byte/strncpy" },
          { code: "snprintf(buf, n, fmt, …)", desc: "Safe formatted write; always null-terminates", link: "https://en.cppreference.com/w/c/io/fprintf" },
          { code: "strtol / strtod", desc: "String → number with error detection", link: "https://en.cppreference.com/w/c/string/byte/strtol" },
          { code: "qsort(arr, n, size, cmp)", desc: "In-place quicksort with comparator", link: "https://en.cppreference.com/w/c/algorithm/qsort" },
          { code: "bsearch(key, arr, n, size, cmp)", desc: "Binary search on sorted array", link: "https://en.cppreference.com/w/c/algorithm/bsearch" },
        ]
      },
      {
        tag: "patterns", tagClass: "tag-patterns",
        title: "Pointer & Memory Patterns",
        type: "table",
        rows: [
          { code: "int *p = &x;", desc: "Pointer to variable", link: "https://en.cppreference.com/w/c/language/pointer" },
          { code: "*p", desc: "Dereference — access value at address" },
          { code: "p->field", desc: "Dereference struct pointer + member access" },
          { code: "int arr[N];  arr == &arr[0]", desc: "Array name decays to pointer to first element" },
          { code: "void *", desc: "Generic pointer — must cast before dereferencing" },
          { code: "const char *s", desc: "Pointer to read-only data (string literal)" },
          { code: "char * const p", desc: "Read-only pointer, writable data" },
          { code: "sizeof(arr)/sizeof(arr[0])", desc: "Array length (only valid on real array, not pointer!)" },
          { code: "NULL", desc: "Null pointer — always check before dereferencing" },
          { code: "int (*fn)(int, int)", desc: "Function pointer declaration" },
        ]
      },
      {
        tag: "gotchas", tagClass: "tag-gotchas",
        title: "⚠️ Classic Gotchas",
        type: "gotchas",
        items: [
          { text: "No bool before C99. Use <stdbool.h> or 0/non-zero. Any non-zero integer is truthy." },
          { text: "Integer promotion: arithmetic on char/short promotes to int — result type may surprise you." },
          { text: "Signed integer overflow is undefined behaviour. Compiler will assume it never happens.", code: "INT_MAX + 1" },
          { text: "Pointer to local variable becomes dangling as soon as the function returns. Never return it." },
          { text: "free() doesn't null the pointer. Double-free is UB. Set ptr = NULL after freeing." },
          { text: "strcpy / strcat / sprintf have no bounds checking. Prefer strncpy / strncat / snprintf." },
          { text: "= vs == in conditions — C compiles both. if (x = 0) is always false.", code: "if (x = 0)" },
          { text: "Array decay: sizeof(ptr) gives pointer size (8), not array size. Never pass arrays by value — they become pointers." },
          { text: "Uninitialized stack variables contain garbage — reading them is UB.", code: "int x; printf(\"%d\", x);" },
          { text: "% on negative numbers: sign is implementation-defined pre-C99. Use with care." },
        ]
      }
    ]
  }

];
