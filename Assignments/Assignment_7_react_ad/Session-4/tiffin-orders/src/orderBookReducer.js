
const initialState = {
  orders: [
    {
      id: 1,
      customer: "Rahul",
      area: "Navrangpura",
      thalis: 2,
      delivered: false
    },
    {
      id: 2,
      customer: "Amit",
      area: "Satellite",
      thalis: 3,
      delivered: false
    },
    {
      id: 3,
      customer: "Jay",
      area: "Maninagar",
      thalis: 1,
      delivered: false
    }
  ],
  nextId: 4
};

function orderBookReducer(state, action) {
  switch (action.type) {

    case "add_order":
      return {
        ...state,
        orders: [
          ...state.orders,
          {
            id: state.nextId,
            customer: action.payload.customer,
            area: action.payload.area,
            thalis: action.payload.thalis,
            delivered: false
          }
        ],
        nextId: state.nextId + 1
      };

    case "delete_order":
      return {
        ...state,
        orders: state.orders.filter(
          (order) => order.id !== action.payload
        )
      };

    case "mark_delivered":
      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === action.payload
            ? { ...order, delivered: !order.delivered }
            : order
        )
      };

    case "edit_order":
      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === action.payload.id
            ? {
                ...order,
                area: action.payload.area,
                thalis: action.payload.thalis
              }
            : order
        )
      };

    case "clear_delivered":
      return {
        ...state,
        orders: state.orders.filter(
          (order) => !order.delivered
        )
      };

    default:
      return state;
  }
}

export { initialState, orderBookReducer };
