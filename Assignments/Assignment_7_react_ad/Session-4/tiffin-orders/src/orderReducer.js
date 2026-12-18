
const initialState = {
  thali: 1,
  extraRoti: 0,
  sweet: false
};

function orderReducer(state, action) {
  switch (action.type) {

    case "add_thali":
      return {
        ...state,
        thali: Math.min(state.thali + 1, 10)
      };

    case "remove_thali":
      return {
        ...state,
        thali: Math.max(state.thali - 1, 1)
      };

    case "reset":
      return initialState;

    case "add_roti":
      return {
        ...state,
        extraRoti: Math.min(state.extraRoti + 2, 8)
      };

    case "toggle_sweet":
      return {
        ...state,
        sweet: !state.sweet
      };

    case "set_thali": {
      if (action.payload === "") {
        return state;
      }

      const value = Number(action.payload);

      if (!Number.isInteger(value) || value < 1 || value > 10) {
        return state;
      }

      return {
        ...state,
        thali: value
      };
    }

    default:
      return state;
  }
}

export { initialState, orderReducer };
