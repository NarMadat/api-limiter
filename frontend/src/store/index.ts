import { createStore } from 'vuex';

const store = createStore({
  state: {
    user: null,
    users: [],
  },
  mutations: {
    setUser(state, user) {
      state.user = user;
    },
    setUsers(state, users) {
      state.users = users;
    },
  },
  actions: {
    async fetchUsers({ commit }) {
      const response = await fetch('/api/users');
      const data = await response.json();
      commit('setUsers', data);
    },
    async fetchUser({ commit }, userId) {
      const response = await fetch(`/api/users/${userId}`);
      const data = await response.json();
      commit('setUser', data);
    },
  },
  getters: {
    getUser: (state) => state.user,
    getUsers: (state) => state.users,
  },
});

export default store;