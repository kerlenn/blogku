// js/storage.js
// semua urusan baca/tulis localStorage dikumpulkan di sini.

const KUNCI = "blogku-posts";

export function getPosts() {
    const data = localStorage.getItem(KUNCI);
    if (data === null) {
        savePosts(contohPosts); // pertama kali dibuka: isi dengan contoh
        return contohPosts;
    }
    return JSON.parse(data);
}

export function savePosts(posts) {
    localStorage.setItem(KUNCI, JSON.stringify(posts));
}

export function getPostById(id) {
    return getPosts().find((post) => post.id === id);
}

export function addPost(post) {
    savePosts([post, ...getPosts()]); // post baru di paling depan
}

export function deletePost(id) {
    savePosts(getPosts().filter((post) => post.id !== id));
}