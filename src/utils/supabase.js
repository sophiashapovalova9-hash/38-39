// В начале строке мы импортируем функцию createClient из библиотеки Supabase JS.
// Это официальный клиент, который позволяет удобно взаимодействовать с Supabase из JavaScript-кода.
import { createClient } from '@supabase/supabase-js'

// Далее импортируется config из локального файла. Это тот самый объект конфигурации,
// где уже хранятся все нужные значения, включая URL проекта и публичный ключ.
import config from '../config.js'

// Затем создаётся переменная supabase. В неё записывается результат вызова createClient(...).
// Внутрь передаются два параметра:
// config.supabase.url — адрес проекта в Supabase,
// и config.supabase.anonKey — публичный ключ доступа.
// Эти данные нужны, чтобы клиент мог подключаться к нужному проекту и выполнять запросы.
const supabase = createClient(config.supabase.url, config.supabase.anonKey)

export default supabase

// По сути, на этом этапе мы настраиваем подключение к Supabase один раз,
// чтобы потом не делать его в каждом файле отдельно — именно в этом заключается прелесть работы с модулями.