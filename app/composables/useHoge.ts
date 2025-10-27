export const useHoge = () => {
    const hoge = ref<Foo[]>([ useFoo(), useFoo()])

    hoge.value.push(useFoo());
    return {
        hoge
    }
}