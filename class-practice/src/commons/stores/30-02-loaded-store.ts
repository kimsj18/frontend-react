import { create } from 'zustand'

export const useLoadedStore = create((set) => {

    return {
        isLoaded: false,

        setAccessToken: () => {
            set(() => ({
                isLoaded: true
            }))
        }
    }



})