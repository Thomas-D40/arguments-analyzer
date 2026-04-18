import { useReducer } from 'react';
import { analyzeArgument } from '../api/evidenceEngine';

const INITIAL = { status: 'idle', result: null, error: null };

function reducer(state, action) {
  switch (action.type) {
    case 'SUBMIT':  return { ...INITIAL, status: 'loading' };
    case 'SUCCESS': return { status: 'success', result: action.payload, error: null };
    case 'ERROR':   return { status: 'error', result: null, error: action.payload };
    default:        return state;
  }
}

function classifyError(err) {
  if (!err.status) return { type: 'network', detail: String(err) };
  if (err.status === 401 || err.status === 403) return { type: 'auth', detail: String(err.status) };
  if (err.status === 422) return { type: 'validation', detail: String(err.status) };
  if (err.status === 429) return { type: 'rate_limit', detail: String(err.status) };
  return { type: 'unknown', detail: String(err.status) };
}

export function useAnalysis() {
  const [state, dispatch] = useReducer(reducer, INITIAL);

  async function submit(argument, mode) {
    dispatch({ type: 'SUBMIT' });
    try {
      const result = await analyzeArgument(argument, mode);
      dispatch({ type: 'SUCCESS', payload: result });
    } catch (err) {
      dispatch({ type: 'ERROR', payload: classifyError(err) });
    }
  }

  return { state, submit };
}
