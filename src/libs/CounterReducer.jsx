const initialState = { count: 0 }

const reducer = (state, action) => {
    switch (action.type) {
        case 'increment':
            return {count: state.count + 1}
            break;
        case 'decrement':
            return {count: state.count - 1}
            break;
        case 'reset':
            return {count: 0}
            break;
    
        default:
            break;
    }
}

export {initialState, reducer}