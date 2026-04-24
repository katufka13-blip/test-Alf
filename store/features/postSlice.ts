import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PostTypes } from "@/sharedTypes/shared.Types";

type initialStateType = {
  currentPost: PostTypes | null;
};

const initialState: initialStateType = {
  currentPost: null,
};

const postSlice = createSlice({
  name: "Posts",
  initialState,
  reducers: {
    setCurrentPost: (state, action: PayloadAction<PostTypes>) => {
      state.currentPost = action.payload;
    },
  },
});

export const { setCurrentPost } = postSlice.actions;
export const postSliceReducer = postSlice.reducer;
