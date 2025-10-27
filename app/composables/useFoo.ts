
export type Foo = {
    foo: Ref<string>;
    bar: ComputedRef<string>;
}
export const useFoo = (): Foo => {
    const foo = ref('foo');
    const bar = computed(() => foo.value + 'bar');
    return {
        foo,
        bar,
    }
}