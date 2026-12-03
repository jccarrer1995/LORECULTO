import { getAllDesigns } from '../services/designService.js'
import { createTopic, getTopics, setTopicActive, updateTopic } from '../services/topicService.js'
import { countDesignsByTopic } from '../utils/catalog.js'
import { useAsyncData } from './useAsyncData.js'

const EMPTY = { topics: [], designs: [] }

const loadTopicsPage = async () => {
  const [topics, designs] = await Promise.all([getTopics(), getAllDesigns()])
  return { topics, designs }
}

const nextOrder = (topics) => Math.max(0, ...topics.map(({ orden }) => orden ?? 0)) + 1

/** Temáticas del panel, cuántos diseños tiene cada una y sus acciones. */
export function useTopics() {
  const { data, ready, loading, error, reload, mutate } = useAsyncData('admin:topics', loadTopicsPage)
  const { topics, designs } = data ?? EMPTY

  return {
    topics,
    designCounts: countDesignsByTopic(designs),
    /** Posición sugerida para una temática nueva: al final de las pills. */
    nextOrder: nextOrder(topics),
    ready,
    loading,
    error,
    reload,
    /** Crea (id null) o actualiza una temática. */
    saveTopic: (id, input) => mutate(() => (id ? updateTopic(id, input) : createTopic(input))),
    toggleTopic: (id, activa) => mutate(() => setTopicActive(id, activa)),
  }
}
