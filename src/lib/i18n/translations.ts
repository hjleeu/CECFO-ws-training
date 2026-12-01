export type Language = "zh" | "en" | "it"

export const translations = {
    zh: {
        home: {
            worshipSets: "敬拜歌单",
            all: "查看全部"
        },
        nav: {
            home: "首页",
            songs: "曲库",
            player: "播放列表",
            admin: "管理",
            theme: "主题",
            dark: "暗色",
            light: "亮色"
        },
        select: {
            new: "新增"
        },
        metronome: {
            metronome: "节拍器",
            play: "播放",
            stop: "停止"
        },
        song: {
            show: "显示",
            lyrics: "歌词",
            chords: "和弦",
            jianpu: "歌谱",
            pinyin: "拼音",

            withAudio: "有音频",

            unknownArtist: "未知艺术家",
            singles: "单曲",
            searchPlaceholder: "搜索歌名、艺术家、专辑...",
            allArtist: "全部艺术家",
            allKey: "全部调性",
            clearFilter: "清除筛选",
            noMatches: "没有找到符合条件的歌曲。",
            showingCount: "显示中 {count} / {total} 首歌曲.",

            back: "返回",
            transpose: "调性",
            down: "降半调",
            up: "升半调",
            reset: "重置",
            original: "原调",

            favorite: "我的收藏",
            emptyFavorite: "点击爱心添加到收藏。",
            latest: "最近更新",
            all: "查看全部",
            random: "随机推荐",
            library: "曲库",
            emptyLibrary: "暂未任何歌谱数据。"
        },
        admin: {
            heading: "管理页面",
            load: "载入已有歌曲",
            editing: "编辑中",
            clear: "清空",

            title: "歌名",
            artist: "艺术家",
            album: "专辑",
            timeSignature: "拍号",

            save: "录入"
        },
        player: {
            title: "播放器",
            queue: "播放队列",
            emptyQueue: "队列为空，请在曲库的歌曲卡片上点击加入队列。",
            noLyrics: "暂无歌词",
            withLyrics: "有歌词",
            seek: "进度",
            prev: "上一首",
            next: "下一首",
            play: "播放",
            pause: "暂停",
            addToQueue: "加入队列",
            removeFromQueue: "移出队列",
            clear: "清空"
        },
        copyright: {
            link: "版权声明",
            title: "版权声明",
            p1: "本站展示的诗歌、歌词、曲谱、音频、图片等内容，其著作权及相关权利均归原作者及原权利人所有，本站不主张对上述内容的任何权利。",
            p2: "本站仅提供敬拜辅助功能，供教会敬拜团队内部练习与服事使用，不以营利为目的。",
            p3: "未经权利人许可，请勿将本站内容转载、复制、传播或用于商业用途。",
            p4: "如您是权利人，认为本站内容侵犯了您的合法权益，请通过下方联系方式与我们联系。我们收到通知并核实后，将及时删除或修改相关内容。",
            contactLabel: "联系方式"
        },
        practice: {
            practiceMode: "练习",
            micError: "未连接有效麦克风",
            headphoneError: "请佩戴耳机后重试",
            result: "练习结果",
            skills: {
                pitch: "音准",
                rhythm: "进拍准确率",
                stability: "长音稳定性",
                fluency: "流畅度",
                attack: "起音",
                release: "收音"
            },
            averagePitch: "平均音高偏差",
            onPitch: "在调上",
            notSung: "没唱",
            outOfTune: "走调",
            higher: "偏高",
            lower: "偏低",
            entryDelay: "进拍延迟",
            late: "偏晚",
            early: "偏早",
            noteToReview: "需要加强的音",
            goodJob: "完美无瑕",
            bar: "第{n}小节",
            andMore: "... 以及{}个"
        }
    },
    it: {
        home: {
            worshipSets: "Worship sets",
            all: "Visualizza tutti"
        },
        nav: {
            home: "Home",
            songs: "Libreria",
            player: "Player",
            admin: "Gestione",
            theme: "Tema",
            dark: "Scuro",
            light: "Chiaro"
        },
        select: {
            new: "Nuovo"
        },
        metronome: {
            metronome: "Metronomo",
            play: "Play",
            stop: "Stop"
        },
        song: {
            show: "Visualizza",
            lyrics: "Testo",
            chords: "Accordi",
            jianpu: "Jianpu",
            pinyin: "Pinyin",

            withAudio: "Con audio",

            unknownArtist: "Artista sconosciuto",
            singles: "Singles",
            searchPlaceholder: "Cerca titolo, artista, album...",
            allArtist: "Tutti gli artisti",
            allKey: "Tutte le tonalità",
            clearFilter: "Rimuovi filtri",
            noMatches: "Nessuna corrispondenza trovata.",
            showingCount: "Visualizzando {count} / {total} canzoni.",

            back: "Torna indietro",
            transpose: "Tonalità",
            down: "Abbassa",
            up: "Alza",
            reset: "Ripristina",
            original: "Originale",

            favorite: "Preferiti",
            emptyFavorite: "Click sul cuore per aggiungre ai preferiti.",
            latest: "Ultimi aggiornamenti",
            all: "Visualizza tutti",
            random: "Consigli random",
            library: "Catalogo",
            emptyLibrary: "Nessun dato per il momento."
        },
        admin: {
            heading: "Pagina di gestione",
            load: "Carica esistente",
            editing: "Modificando",
            clear: "Svuota",

            title: "Titolo",
            artist: "Artista",
            album: "Album",
            timeSignature: "Battito",

            save: "Salva"
        },
        player: {
            title: "Player",
            queue: "Coda di riproduzione",
            emptyQueue: "La coda è vuota. Aggiungi canzoni con il pulsante sulla scheda in libreria.",
            noLyrics: "Testo non disponibile",
            withLyrics: "Con testo",
            seek: "Posizione",
            prev: "Precedente",
            next: "Successivo",
            play: "Riproduci",
            pause: "Pausa",
            addToQueue: "Aggiungi alla coda",
            removeFromQueue: "Rimuovi dalla coda",
            clear: "Svuota"
        },
        copyright: {
            link: "Copyright",
            title: "Avviso sul copyright",
            p1: "I canti, i testi, gli spartiti, i file audio, le immagini e gli altri contenuti presenti su questo sito restano di proprietà dei rispettivi autori e titolari dei diritti. Il sito non rivendica alcun diritto su tali contenuti.",
            p2: "Il sito offre soltanto strumenti di supporto al culto, per la pratica e il servizio interni del gruppo di lode della chiesa, senza scopo di lucro.",
            p3: "Si prega di non riprodurre, copiare, diffondere né utilizzare a fini commerciali tali contenuti senza il permesso dei titolari dei diritti.",
            p4: "Se sei un titolare dei diritti e ritieni che un contenuto del sito violi i tuoi diritti, scrivici ai recapiti indicati qui sotto. Dopo aver ricevuto la segnalazione e averla verificata, rimuoveremo o correggeremo tempestivamente il contenuto in questione.",
            contactLabel: "Contatti"
        },
        practice: {
            practiceMode: "Allenati!",
            micError: "Nessun dispositivo di entrata valido",
            headphoneError: "Collegati con le cuffie",
            result: "Risultato",
            skills: {
                pitch: "Intonazione",
                rhythm: "Ritmo",
                stability: "Stabilità",
                fluency: "Fluidità",
                attack: "Attacco",
                release: "Chiusura"
            },
            averagePitch: "Intonazione media",
            onPitch: "Intonato",
            notSung: "Non cantante",
            outOfTune: "Stonate",
            higher: "più alto",
            lower: "più basso",
            entryDelay: "Ritardo di ingresso",
            late: "in ritardo",
            early: "in anticipo",
            noteToReview: "Note da rivedere",
            goodJob: "Ottimo lavoro, niente da rivedere.",
            bar: "Battuta {n}",
            andMore: "... e {n} ancora"
        }
    },
    en: {
        home: {
            worshipSets: "Worship sets",
            all: "View all"
        },
        nav: {
            home: "Home",
            songs: "Songs",
            player: "Player",
            admin: "Admin",
            theme: "Theme",
            dark: "Dark",
            light: "Light"
        },
        select: {
            new: "New"
        },
        metronome: {
            metronome: "Metronome",
            play: "Play",
            stop: "Stop"
        },
        song: {
            show: "Show",
            lyrics: "Lyrics",
            chords: "Chords",
            jianpu: "Jianpu",
            pinyin: "Pinyin",

            withAudio: "With audio",

            unknownArtist: "Unknown artist",
            singles: "Singles",
            searchPlaceholder: "Search title, artist, album...",
            allArtist: "All artists",
            allKey: "All key",
            clearFilter: "Clear filters",
            noMatches: "No songs matches.",
            showingCount: "Showing {count} / {total} songs.",

            back: "Go back",
            transpose: "Key",
            down: "Down",
            up: "Up",
            reset: "Reset",
            original: "Original",

            favorite: "Favorites",
            emptyFavorite: "Try to add song to favorites.",
            latest: "Latest updates",
            all: "Show all",
            random: "Recommended random",
            library: "Library",
            emptyLibrary: "There are no songs yet."
        },
        admin: {
            heading: "Admin page",
            load: "Load from db",
            editing: "Editing",
            clear: "Clear",

            title: "Title",
            artist: "Artist",
            album: "Album",
            timeSignature: "Time signature",

            save: "Save"
        },
        player: {
            title: "Player",
            queue: "Queue",
            emptyQueue: "Your queue is empty. Add songs with the button on a song card in the library.",
            noLyrics: "No lyrics available",
            withLyrics: "Lyrics",
            seek: "Seek",
            prev: "Previous",
            next: "Next",
            play: "Play",
            pause: "Pause",
            addToQueue: "Add to queue",
            removeFromQueue: "Remove from queue",
            clear: "Clear"
        },
        copyright: {
            link: "Copyright",
            title: "Copyright Notice",
            p1: "The hymns, lyrics, scores, audio, images and other content shown on this site remain the property of their original authors and rights holders. This site claims no rights over such content.",
            p2: "This site only provides worship-support tools, for internal practice and ministry use by the church worship team, and is not operated for profit.",
            p3: "Please do not reproduce, copy, distribute or use this content commercially without permission from the rights holders.",
            p4: "If you are a rights holder and believe that any content on this site infringes your rights, please contact us using the details below. Once we receive your notice and verify it, we will promptly remove or amend the content concerned.",
            contactLabel: "Contact"
        },
        practice: {
            practiceMode: "Practice",
            micError: "No input devices detected",
            headphoneError: "Please use headphones",
            result: "Result",
            skills: {
                pitch: "Pitch",
                rhythm: "Rhythm",
                stability: "Stability",
                fluency: "Fluency",
                attack: "Attack",
                release: "Release"
            },
            averagePitch: "Average pitch",
            onPitch: "on pitch",
            notSung: "not sung",
            outOfTune: "out of tune",
            higher: "higher",
            lower: "lower",
            entryDelay: "Entry delay",
            late: "late",
            early: "early",
            noteToReview: "Note to review",
            goodJob: "Good job, nothing needs to review.",
            bar: "Bar {n}",
            andMore: "... and {n} more"
        }
    }
}

export type TranslationKey = typeof translations["zh"]