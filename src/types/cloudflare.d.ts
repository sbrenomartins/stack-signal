interface KVNamespace {
  get<T = string>(key: string, type?: 'text' | 'json'): Promise<T | null>
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>
}
