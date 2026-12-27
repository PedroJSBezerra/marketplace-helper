// ==UserScript==
// @name         Marketplace - Janela Flutuante & Filtro Dinâmico + Camuflagem Anti-Robô
// @match        https://*.facebook.com/*
// @namespace    http://tampermonkey.net/
// @version      0.57.48
// @updateURL    https://raw.githubusercontent.com/PedroJSBezerra/marketplace-helper/main/marketplaceHelper.user.js
// @downloadURL  https://raw.githubusercontent.com/PedroJSBezerra/marketplace-helper/main/marketplaceHelper.user.js
// @description  Janela flutuante, organização por Filtros, Listas e Item Aberto, com progresso estável no botão de atualização e dados do vendedor, avaliação de compra e banco unificado com coletor de vendidos por marca/modelo, busca de vendidos (availability=out of stock), fila automática de termos e verificação dos não identificados pela descrição do anúncio, ritmo leve anti-limitação, período de vendidos em 30 dias por padrão ocultação da seção de resultados distantes fora da área selecionada e passada de robustez (seletores com fallback em cadeia, isolamento por módulo e diagnóstico de saúde no painel) e correção do pisca-e-volta dos resultados distantes (estado persistente + CSS !important) feedback em área geral de notificações no topo do painel (barra tipo Android, histórico da sessão, progresso vira concluído), botões de ação do item aberto reconhecidos por aria-label/texto/fileira de ícones e cabeçalho distante em span/div como caminho normal e sincronização automática (☁️) dos salvos/ocultos/vendidos pro app da barra lateral via endpoint configurável (aceita colar só o token ou a URL completa com ?token=), com token guardado só no Tampermonkey (nunca no código nem na exportação) e painel reorganizado (v0.57.14: hierarquia cabeçalho → status → abas → conteúdo, diagnóstico e histórico fechados por padrão e fechando ao navegar, fonte única de feedback sem duplicar números) e painel de compra (v0.57.15: botão 📊 Compra ao lado do Banco abre painel colado ao Helper com busca de aparelho, card AnTuTu/tela/vendidos do Radar e calculadora ligada à avaliação existente, dados do endpoint do Radar com o token do sync e cache local de 24h) e veredito por aparelho (v0.57.16: salvar o veredito vinculado ao modelo, sem salvar o anúncio, com histórico consultável no painel de compra) e lista de defeitos reorganizada (v0.57.18: ordem tela, bateria, dock de carga, botões, gaveta do chip, câmeras, vidro/tampa, carcaça; serviço só R$60, sem a opção R$120; campo livre nomeável no fim dos defeitos) e calculadora única (v0.57.19: a avaliação duplicada saiu da aba Item Aberto, fica só no painel 📊 Compra; ao salvar Interesse com modelo definido na calculadora, o título gravado é o nome do modelo e o título original do anúncio fica em tituloOriginal/histórico) e histórico de vereditos legível (v0.57.20: filhos da coluna rolável do painel de compra não encolhem mais — a lista expandida de vereditos aparecia esmagada, só com o botão de limpar visível) e observação em tempo real (v0.57.21: Salvar na observação substitui o texto visível no Item Aberto e na anotação da grade na hora do clique, além de gravar) e histórico de vereditos estável (v0.57.22: o processador da grade não trata mais os links de referência dos vereditos salvos, dentro do painel de compra, como cards — era ele que colapsava os itens ~2s depois de abrir a lista; e o pré-preenchimento ao recarregar só usa modelo salvo/título/diálogo do anúncio aberto, descartando modelo velho sem correspondência em vez de abrir um aparelho padrão) e vereditos sem confirmação (v0.57.23: excluir veredito salvo e limpar o histórico do modelo apagam direto no clique, sem prompt OK/Cancelar, com feedback na barra de notificações) e motor fase 2 (v0.57.24: vereditos e bases de revenda sobem pro banco Neon e sincronizam — salvar/excluir/limpar/base enviam com o mesmo token do sync, abrir o painel busca e funde por id/data, exclusão vira tombstone e limpar grava marca temporal pra nada ressuscitar; offline continua local com fila pra próxima abertura) e QR do token (v0.57.25: menu do Tampermonkey mostra QR local do token de sincronização pra ler com a câmera do iPhone e colar no garimpo/outro navegador, sem cavar o armazenamento do Tampermonkey; fecha sozinho em 60s e o token em texto não aparece na tela) e rolagem da lista (v0.57.26: filhos da coluna rolável do painel principal não encolhem mais — mesma correção da v0.57.20 no painel de compra, que faltava no #janela-conteudo —, rolagem contida no painel sem vazar pra página do Facebook, grupos abertos e posição de rolagem preservados entre redesenhos da lista, que antes fechavam o grupo, colapsavam a altura e jogavam a rolagem de volta) e verificação de salvos no motor (v0.57.27: a leitura pelo celular não se provou — casca vazia no www e mbasic sem sessão —, então quem verifica é o PC: "Verificar salvos" em Listas → Interesse roda em 3 trilhas desencontradas com botão Parar, para tudo em checkpoint/limitação, e empurra ativo/vendido/excluído/não confirmado pro motor com origem pc pros selos do Mini Helper; pedido feito no celular aparece como notificação e destaque no botão, sem varredura automática) e limpeza de miniaturas (v0.57.28: botão em Listas limpa só o cache local de miniaturas de vendidos/excluídos/ocultos e esses grupos não voltam a cachear; anúncio, observação, estado e histórico ficam; nenhuma imagem vai pra servidor/banco) e miniatura some do card (v0.57.29: limpar também marca localmente vendidos/excluídos/ocultos pra foto não renderizar nem pela URL do Facebook — antes o card caía pra URL gravada e a foto continuava visível; ativos de Interesse mantêm foto) e miniaturas prontinhas na sincronização (v0.57.30: toda sincronização mantém as miniaturas sozinha — Interesse ativo ganha a que falta e atualiza a que mudou de foto, sem rebaixar a que não mudou; oculto, vendido e excluído perdem cache e foto do card automaticamente, sem ressuscitar; busca de imagem faltante em ritmo leve, uma por vez; aviso só quando algo mudou; nenhuma imagem vai pra servidor/banco) e foto de salvo antigo (v0.57.31: salvo de Interesse com URL de foto gravada mas morta no CDN — típico de anúncio salvo em versão antiga — agora cai pra busca do og:image na página do anúncio na mesma rodada, em vez de ficar sem imagem pra sempre; falha de um não bloqueia os outros, teto por rodada continua na próxima e o resumo avisa quantos ficaram sem imagem recuperável) e lista gelada (v0.57.32: grupo 🧊 GELADA nas Listas, abaixo de vendidos/excluídos, pra anúncio que não responde ou foi denunciado — botão 🧊 no card da grade, nas listas e no Item Aberto move pra gelada direto, sem prompt, com motivo/data no histórico; gelado some da grade como oculto, perde miniatura como vendido/excluído/oculto, sincroniza pro motor/Mini Helper no mesmo pacote e volta pra Interesse/Ocultos pelos botões do card) e gelada que não desfaz (v0.57.33: redesenho da lista destruía o campo de observação focado, o evento change disparava salvarNota com o texto velho e o anúncio gelado voltava pra Interesse segundos depois da sincronização — agora salvar/ocultar automático nunca descongela; só Salvar Interesse, Salvar na observação e Ocultar explícitos tiram da gelada, e pacote/servidor tratam gelado como vencedor sobre Interesse/Ocultos; e redesenho na hora: gelar/descongelar redesenha a lista sem atualizar a página — grupo GELADA nasce aberto, contadores Interesse/Ocultos atualizam junto e o card sai da lista atual, mantendo rolagem e grupos abertos) e lista em contato (v0.57.34: grupo 💬 EM CONTATO verde WhatsApp nas Listas, entre excluídos e gelada, pra separar quem ele está esperando resposta — botão 💬 no card da grade, nas listas e no Item Aberto move direto sem prompt, com data/motivo no histórico; diferente da gelada, em contato é espera ativa: continua visível na grade com selo/borda verde e miniatura normal; volta pra Interesse/Ocultos ou vai pra gelada pelos botões do card, sincroniza pro motor/Mini Helper no mesmo pacote) e mover sem expandir + observação que salva (v0.57.35: mover pra gelada/em contato ou voltar não expande mais o grupo destino nem rola a lista — só feedback mínimo, notificação na barra, contador do grupo e card saindo da lista atual, grupo destino continua fechado salvo se já estava aberto manualmente, revertendo o grupo-nasce-aberto da v0.57.33/34; e Salvar na observação da calculadora tem o mesmo efeito completo de Salvar Interesse — anúncio não salvo, oculto, gelado ou em contato entra/volta pra Interesse com título do modelo, observação do veredito, sincronização e contadores/listas redesenhados na hora sem expandir grupo) e uma lista só (v0.57.36: anúncio existe em UMA lista apenas — Interesse, Ocultos, Em Contato ou Gelada; entrar numa sai de todas as outras, duplicata pré-existente é limpa na abertura mantendo o movimento mais novo, chave canônica pelo id do anúncio junta variantes de URL, e pacote/servidor/Mini Helper devolvem um registro só) e mover que fica (v0.57.37: mover pra em contato/gelada registrava no histórico mas o card continuava em Interesse — guardas e deletes por URL exata deixavam variante do mesmo anúncio escapar e anotação automática recriava a nota com carimbo novo vencendo a deduplicação; agora toda entrada de mover/salvar/ocultar normaliza a chave pelo id canônico nas quatro listas, refresh automático não renova o carimbo do movimento e gelada/em contato vencem interesse/ocultos em qualquer duplicata) e observação que não apaga (v0.57.38: clicar no card da conversa/mover pra em contato ou gelada com campo vazio gravava observação vazia por cima da existente — agora observação vazia nunca vence preenchida em clique, mover, sync, import ou servidor; só edição explícita dele ou Salvar na observação da calculadora muda o texto, entre preenchidas vence a explícita mais nova, e observação vazia na lista é restaurada da cópia do banco unificado ao sincronizar/abrir) e grupo que não se perde (v0.57.39: mover pra em contato/gelada a partir da página do anúncio gravava query "geral" por cima do grupo de pesquisa salvo e o anúncio caía no grupo GERAL ao voltar pra Interesse — agora query "geral"/vazia nunca sobrescreve grupo salvo em mover, salvar, ocultar, sync, import ou banco; voltar pra Interesse volta pro grupo original e registro que caiu em GERAL é restaurado do banco/histórico/modelo salvo ao sincronizar) e verificação das três listas (v0.57.40: "Verificar salvos" cobre Interesse + Em Contato + Gelada — contador soma as três, resumo quebra ativo/vendido/excluído por lista destacando gelado/em contato que virou vendido/excluído, selos sobem pro motor/Mini Helper e pedido do celular cobre as três; anúncio não muda de lista sozinho, só ganha selo) e status na casa (v0.57.41: Interesse é a casa única — contato 💬 e gelada 🧊 viram status do registro agrupado por modelo, com statusEm/denunciadoEm, migração automática das listas legadas, barra de filtro Todos/Interesse/💬/🧊/Vendidos/Excluídos com contadores, filtro aglomerado ordenado por statusEm com dias sem resposta, fila de denúncia na gelada, ações em lote com confirmação, pacote de sync com todos os registros da casa em anuncios_salvos + subconjuntos legados e merge por status mais novo) e anotação do celular (v0.57.42: compartilhar do Facebook no iPhone abre o garimpo na anotação do anúncio pelo Atalho; anotação salva no celular e anúncio criado lá como Interesse são baixados/mesclados do motor antes de cada sync, sem apagar status/grupo/observação) e clique sem delay (v0.57.43: ação nos cards grava só na lista local e responde na hora — card colapsa/sai, contadores atualizam; migração de status roda uma vez por sessão, reconciliação do banco unificado vira trabalho de fundo coalescido após inatividade curta ou ao sair de perto, com flush antes de exportar/sincronizar/verificar/coletar; nuvem espera ~50s sem interação ou sair da aba/janela, teto de 4 min, botão manual continua imediato; redesenho da lista e varredura da grade coalescidos em rajada) e calculadora alinhada ao space (v0.57.44: valores pré-determinados por modelo ficam salvos e pré-carregam — base e custo de peça editados persistem local e no Neon, tabela de peças acompanha os preços dele por aparelho; tela padrão é a primeira linha dele, não a mais barata da CS CELL, que só entra como sugestão rotulada quando o modelo ainda não tem valor dele e sugestão não editada nunca grava como padrão — iPhone 11 base R$700 tela R$80, XR base R$500 tela R$90 bateria R$70 vidro/tampa R$20; fichas de peças sincronizam com a tabela calculadora_pecas do Neon via /api/vereditos?recurso=pecas, mais recente vence, baixar/mesclar ao abrir e enviar ao salvar; histórico de vereditos em lista um defeito por linha com valor alinhado, total de descontos e vale até em destaque; editar avaliação salva pelo card do histórico — defeitos, base, observação e link — mantendo o mesmo id e sincronizando a edição pro Neon, com campo de observação também ao salvar avaliação nova) e observação no formato do painel (v0.57.45: o veredito gravado na observação — Salvar na observação, salvar veredito e auto-preenchimento ao Salvar Interesse — usa a mesma lista do painel 📊 Compra: Base de revenda, uma linha por desconto com ✕ e −R$, Total de descontos e Vale até, DESCARTAR em destaque na mesma lista; observação antiga da calculadora é exibida no formato novo sem reescrever o dado e observação escrita à mão nunca é convertida nem sobrescrita; campo de observação do Item Aberto e anotação da grade em fonte monoespaçada) e aba do item + dropdowns de peça + resumo no topo (v0.57.47: clicar num anúncio pula o Helper pra aba Item: Aberto sozinho, sem ficar em Listas/Filtros e sem arrastar de volta se ele trocar de aba com o anúncio aberto; calculadora ganha dropdown ▾ nas peças com opcionais — tela lista todas as marcas/qualidades da CS CELL de dezembro/2026 embutidas, ✓ segue a regra clicável e ⚠ fora da regra visível mas fora da conta, e bateria/câmera/etc. listam preços já cotados no histórico de vereditos e o padrão salvo dele; observação editável da lista vira textarea monoespaçada com altura das linhas e a anotação da grade reajusta a altura a cada processamento, sem colapsar ao voltar do anúncio aberto; resumo final Vale até/DESCARTAR sobe pro topo da calculadora, primeira leitura antes dos checkboxes) e anotação com Vale até primeiro (v0.57.48: observação gerada pela calculadora abre com Vale até R$X, depois Base de revenda, descontos com ✕ e Total de descontos por último; observação antiga gerada no formato anterior é exibida convertida pra nova ordem sem reescrever o dado, manual intacta; histórico de vereditos idem) e minimizar no topo direito (v0.57.46: botão minimizar/maximizar ⎯/+ alinhado no canto superior direito do cabeçalho, na linha do título, com os botões seletores/sync/Compra/Banco na linha de baixo).
// @run-at       document-end
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @grant        GM_listValues
// @connect      facebook.com
// @connect      fbcdn.net
// @connect      fbsbx.com
// @connect      boardview-pj-mobile.vercel.app
// ==/UserScript==

(function () {
    'use strict';

    // =====================================================================
    // CHAVES DE ARMAZENAMENTO
    // =====================================================================
    const CHAVE_OCULTOS = 'fb_mp_ocultos_v15';
    const CHAVE_NOTAS = 'fb_mp_notas_v15';
    // Chaves legadas (v0.57.32/34): gelada/em contato eram listas-casa;
    // desde a v0.57.41 são status na casa (Interesse) e estas chaves só
    // são lidas na migração/import antigo, depois ficam vazias.
    const CHAVE_GELADOS = 'fb_mp_gelados_v1';
    const CHAVE_EM_CONTATO = 'fb_mp_em_contato_v1';
    const CHAVE_TERMOS = 'fb_mp_termos_exclusao_v1';
    const CHAVE_POS_JANELA = 'fb_mp_janela_pos_v1';
    const CHAVE_APENAS_INTERESSE = 'fb_mp_apenas_interesse_v1';
    const CHAVE_IMAGENS = 'fb_mp_imagens_v1';
    const CHAVE_MINIATURAS_LIMPAS = 'fb_mp_miniaturas_limpas_v1';
    // v0.57.30: meta local da miniatura (identidade da foto de origem
    // + última falha de busca) pra atualizar só quando a foto mudou.
    const CHAVE_MINIATURAS_META = 'fb_mp_miniaturas_meta_v1';
    const CHAVE_ABA_PRINCIPAL = 'fb_mp_aba_principal_v3';
    const CHAVE_SUB_ABA_FILTROS = 'fb_mp_sub_aba_filtros_v1';
    const CHAVE_SUB_ABA_LISTAS = 'fb_mp_sub_aba_listas_v1';
    const CHAVE_FILTRO_STATUS_LISTA = 'fb_mp_filtro_status_lista_v1';
    const CHAVE_ULTIMO_LOG_GERAL = 'fb_mp_ultimo_log_geral_v1';
    const CHAVE_ULTIMO_LOG_INTERESSE = 'fb_mp_ultimo_log_interesse_v1';
    const CHAVE_ULTIMO_LOG_OCULTOS = 'fb_mp_ultimo_log_ocultos_v1';
    const CHAVE_ULTIMO_LOG_ABERTO = 'fb_mp_ultimo_log_aberto_v1';
    const CHAVE_PESQUISAS_SALVAS = 'fb_mp_pesquisas_salvas_v1';
    const CHAVE_MODO_GRADE_ESPECIFICO = 'fb_mp_modo_grade_especifico_v1';
    const CHAVE_FILTRO_ATIVO = 'fb_mp_filtro_termos_ativo_v1';
    const CHAVE_FILTROS_NOMEADOS = 'fb_mp_filtros_nomeados_v1';
    const CHAVE_FILTRO_NOME_ATUAL = 'fb_mp_filtro_nome_atual_v1';
    const CHAVE_BANCO = 'fb_mp_banco_unificado_v1';
    const CHAVE_TERMOS_COLETA = 'fb_mp_termos_coleta_vendidos_v1';
    const CHAVE_FILA_COLETA = 'fb_mp_fila_coleta_vendidos_v1';
    const CHAVE_CACHE_COLETA = 'fb_mp_cache_coleta_vendidos_v1';
    const CHAVE_OCULTAR_DISTANTES = 'fb_mp_ocultar_distantes_v1';
    // Sincronização dos salvos (v0.57.7): config só no GM, token nunca no código.
    const CHAVE_SYNC_ENDPOINT = 'fb_mp_sync_salvos_endpoint_v1';
    const CHAVE_SYNC_TOKEN = 'fb_mp_sync_salvos_token_v1';
    const CHAVE_SYNC_AUTO = 'fb_mp_sync_salvos_auto_v1';
    const CHAVE_SYNC_ULTIMO_HASH = 'fb_mp_sync_salvos_ultimo_hash_v1';
    const CHAVE_SYNC_ULTIMO_ENVIO = 'fb_mp_sync_salvos_ultimo_envio_v1';
    const SYNC_ENDPOINT_PADRAO = 'https://boardview-pj-mobile.vercel.app/api/helper-sync';
    // Painel de compra (v0.57.15): estado aberto/fechado lembrado e cache
    // dos dados do Radar (24h). O token é o mesmo do sync (CHAVE_SYNC_TOKEN),
    // lido via obterConfigSync() — nunca duplicado nem registrado.
    const CHAVE_PAINEL_COMPRA_ABERTO = 'fb_mp_painel_compra_aberto_v1';
    const CHAVE_RADAR_CACHE = 'fb_mp_radar_dados_cache_v1';
    // Vereditos por aparelho (v0.57.16): base própria do Pedro, um
    // registro por avaliação salva no painel de compra, vinculada ao
    // MODELO (não ao anúncio). Separada do banco de anúncios; entra na
    // exportação geral, fora do sync enxuto de Salvos.
    const CHAVE_VEREDITOS_APARELHO = 'fb_mp_vereditos_aparelho_v1';
    // Motor fase 2 (v0.57.24): fila de exclusões/limpezas pendentes de
    // envio pro banco (tombstone/marca temporal) + pendência de sync.
    const CHAVE_MOTOR_FILA = 'fb_mp_motor_fila_v1';
    const MAX_IMAGENS_CACHE = 600;

    // =====================================================================
    // ÁREA GERAL DE NOTIFICAÇÕES (v0.57.6): barra fixa no topo do painel,
    // tipo barra de notificações do Android — lugar único do feedback de
    // tudo que ele faz no Helper (salvar, ocultar, excluir, importar,
    // exportar, coleta, verificação, atualização, erro de módulo).
    // A barra mostra a última ação/estado; clique expande o histórico da
    // sessão (últimas 20) com botão de limpar. Substitui o toast de canto
    // da v0.57.5: sem duplicar ruído, sem bloquear clique, sem roubar foco.
    // Estado em andamento usa "chave" fixa: a mesma entrada é atualizada
    // com o progresso e vira concluído no fim, sem empilhar dezenas.
    // =====================================================================
    const NOTIFICACOES = [];
    const NOTIF_MAX = 20;
    const NOTIF_TIPOS = {
        sucesso:   { icone: '✅', cor: '#31a24c' },
        info:      { icone: '🔔', cor: '#a78bfa' },
        erro:      { icone: '⚠️', cor: '#e53935' },
        progresso: { icone: '⏳', cor: '#e6a100' }
    };
    let notifHistoricoAberto = false;

    function horaNotif(ts) {
        const d = new Date(ts);
        const p = (n) => String(n).padStart(2, '0');
        return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
    }

    // Registra (ou atualiza, se a chave já existe) uma notificação.
    // tipo: sucesso | info | erro | progresso. opcoes.chave agrupa estados
    // em andamento (coleta, verificação, atualização em lote).
    function notificar(mensagem, tipo = 'info', opcoes = {}) {
        try {
            const texto = String(mensagem == null ? '' : mensagem).trim();
            if (!texto) return;
            const chave = opcoes.chave || null;
            // v0.57.14: mesma mensagem repetida em seguida não empilha
            // duplicata no histórico — só atualiza a hora da existente.
            if (!chave && NOTIFICACOES[0] && NOTIFICACOES[0].texto === texto) {
                NOTIFICACOES[0].quando = Date.now();
                if (tipo !== 'progresso') notifHistoricoAberto = false;
                renderizarNotificacoes();
                return;
            }
            let entrada = chave ? NOTIFICACOES.find(n => n.chave === chave) : null;
            if (entrada) {
                entrada.texto = texto;
                entrada.tipo = NOTIF_TIPOS[tipo] ? tipo : 'info';
                entrada.quando = Date.now();
                // Sobe pro topo: é a ação atual dele.
                NOTIFICACOES.splice(NOTIFICACOES.indexOf(entrada), 1);
                NOTIFICACOES.unshift(entrada);
            } else {
                NOTIFICACOES.unshift({
                    texto,
                    tipo: NOTIF_TIPOS[tipo] ? tipo : 'info',
                    chave,
                    quando: Date.now()
                });
                if (NOTIFICACOES.length > NOTIF_MAX) NOTIFICACOES.length = NOTIF_MAX;
            }
            // Divulgação progressiva: notificação final volta a barra pra
            // uma linha (a mais recente); progresso não fecha o histórico
            // se ele estiver lendo. Histórico é consulta momentânea.
            if (tipo !== 'progresso') notifHistoricoAberto = false;
            renderizarNotificacoes();
        } catch (e) { /* notificação nunca pode quebrar o Helper */ }
    }

    function renderizarNotificacoes() {
        const barra = document.getElementById('helper-notif-barra');
        if (!barra) return; // painel ainda não criado: fica na fila da sessão
        const ultima = NOTIFICACOES[0];
        const iconeEl = document.getElementById('helper-notif-icone');
        const textoEl = document.getElementById('helper-notif-texto');
        const horaEl = document.getElementById('helper-notif-hora');
        const setaEl = document.getElementById('helper-notif-seta');
        if (ultima) {
            const t = NOTIF_TIPOS[ultima.tipo] || NOTIF_TIPOS.info;
            if (iconeEl) iconeEl.textContent = t.icone;
            if (textoEl) {
                // Barra é uma linha: primeira linha da mensagem, resto no histórico.
                textoEl.textContent = ultima.texto.split('\n')[0];
                textoEl.title = ultima.texto;
            }
            if (horaEl) horaEl.textContent = horaNotif(ultima.quando);
            barra.style.borderLeftColor = t.cor;
        } else {
            if (iconeEl) iconeEl.textContent = '🔔';
            if (textoEl) { textoEl.textContent = 'Nenhuma notificação nesta sessão'; textoEl.title = ''; }
            if (horaEl) horaEl.textContent = '';
            barra.style.borderLeftColor = '#7c3aed';
        }
        if (setaEl) setaEl.textContent = notifHistoricoAberto ? '▴' : '▾';
        barra.setAttribute('aria-expanded', notifHistoricoAberto ? 'true' : 'false');
        const hist = document.getElementById('helper-notif-historico');
        if (!hist) return;
        hist.style.display = notifHistoricoAberto ? 'block' : 'none';
        if (!notifHistoricoAberto) return;
        hist.textContent = '';
        if (!NOTIFICACOES.length) {
            const vazio = document.createElement('div');
            vazio.textContent = 'Nada por aqui ainda — salvar, ocultar, importar, coletar… tudo aparece nesta área.';
            vazio.style.cssText = 'color:#b0b3b8;';
            hist.appendChild(vazio);
            return;
        }
        NOTIFICACOES.forEach(n => {
            const t = NOTIF_TIPOS[n.tipo] || NOTIF_TIPOS.info;
            const linha = document.createElement('div');
            linha.style.cssText = 'display:flex;gap:6px;align-items:flex-start;padding:3px 0;border-bottom:1px solid #2c2d2e;';
            const ic = document.createElement('span'); ic.textContent = t.icone;
            const tx = document.createElement('span');
            tx.textContent = n.texto;
            tx.style.cssText = 'flex:1;white-space:pre-line;word-break:break-word;';
            const hr = document.createElement('span');
            hr.textContent = horaNotif(n.quando);
            hr.style.cssText = 'color:#8a8d91;font-size:9px;white-space:nowrap;padding-top:1px;';
            linha.appendChild(ic); linha.appendChild(tx); linha.appendChild(hr);
            hist.appendChild(linha);
        });
        const limpar = document.createElement('button');
        limpar.textContent = '🧹 Limpar notificações';
        limpar.style.cssText = 'margin-top:6px;background:#3a3b3c;border:1px solid #4c1d95;color:#e4e6eb;font-size:10px;font-weight:bold;padding:3px 8px;border-radius:6px;cursor:pointer;';
        limpar.onclick = (e) => {
            e.stopPropagation();
            NOTIFICACOES.length = 0;
            renderizarNotificacoes();
        };
        hist.appendChild(limpar);
    }

    // v0.57.14 — divulgação progressiva: diagnóstico de saúde e histórico
    // de notificações são consulta momentânea, não estado permanente do
    // painel. Fechados por padrão; navegar entre abas/sub-abas fecha os
    // dois, pra informação não ficar espalhada ocupando o topo.
    function fecharPaineisExpansiveis() {
        const detalhe = document.getElementById('helper-saude-detalhes');
        if (detalhe) detalhe.style.display = 'none';
        const btnSaude = document.getElementById('btn-saude-helper');
        if (btnSaude) btnSaude.setAttribute('aria-expanded', 'false');
        if (notifHistoricoAberto) {
            notifHistoricoAberto = false;
            renderizarNotificacoes();
        }
    }

    // Compatibilidade: os feedbacks que eram toast (v0.57.5) agora caem na
    // barra de notificações. Tipo inferido quando quem chama não informa.
    function mostrarToast(mensagem, tipo) {
        const texto = String(mensagem || '');
        const inferido = tipo || (/inválid|erro|falh/i.test(texto) ? 'erro'
            : /^(selecione|nenhum|nenhuma)/i.test(texto.trim()) ? 'info' : 'sucesso');
        notificar(texto, inferido);
    }

    function obterOcultos() { return GM_getValue(CHAVE_OCULTOS, {}); }
    function obterNotas() { return GM_getValue(CHAVE_NOTAS, {}); }
    // v0.57.41: gelada/contato não são mais listas-casa; são status do
    // registro em Interesse. obterGelados/obterEmContato (abaixo, no
    // bloco de status) devolvem só a visão filtrada da casa. As chaves
    // legadas só são lidas cruas na migração/import e esvaziadas depois.
    function obterGeladosLegado() { return GM_getValue(CHAVE_GELADOS, {}) || {}; }
    function obterEmContatoLegado() { return GM_getValue(CHAVE_EM_CONTATO, {}) || {}; }

    // =====================================================================
    // OBSERVAÇÃO QUE NÃO APAGA (v0.57.38, print 23/12: clicar no card
    // da conversa limpou as observações do XR em contato). Causa:
    // campo vazio/velho na tela virava comentario:'' explícito ao
    // mover, e salvarNota('') apagava nota/comentário. Regra: texto
    // vazio NUNCA vence observação preenchida — clique, mover, sync,
    // import e merge preservam. Só edição explícita dele (digitar/
    // limpar no campo) ou Salvar na observação da calculadora muda;
    // entre duas preenchidas vence a explícita mais nova (obsEm), e
    // limpeza explícita grava observacaoApagadaEm pra não ressuscitar.
    // =====================================================================
    function obsDeItem(item) {
        if (!item) return '';
        for (const v of [item.texto, item.comentario, item.observacao]) {
            if (v && String(v).trim()) return String(v);
        }
        return '';
    }
    function obsEmDeItem(item) {
        if (!item) return 0;
        return Date.parse(item.obsEm || item.observacao_em || item.observacaoEm || '') || 0;
    }
    function obsApagadaEmDeItem(item) {
        if (!item) return 0;
        return Date.parse(item.observacaoApagadaEm || item.observacao_apagada_em || '') || 0;
    }
    // candidatos: itens (qualquer lista/banco). Devolve {texto, em, apagadaEm}.
    function melhorObservacao(candidatos) {
        const itens = (candidatos || []).filter(Boolean);
        const preenchidas = itens
            .map(i => ({ texto: obsDeItem(i), em: obsEmDeItem(i) }))
            .filter(o => o.texto.trim());
        const apagadaEm = Math.max(0, ...itens.map(obsApagadaEmDeItem));
        if (!preenchidas.length) return { texto: '', em: 0, apagadaEm };
        preenchidas.sort((a, b) => b.em - a.em);
        const venc = preenchidas[0];
        // Limpeza explícita mais nova que a observação vence; sem
        // carimbo na observação (registro antigo), a limpeza manda.
        if (apagadaEm && apagadaEm >= venc.em) return { texto: '', em: 0, apagadaEm };
        return { texto: venc.texto, em: venc.em, apagadaEm: 0 };
    }
    function observacaoExistente(url) {
        const id = extrairAdId(url);
        const candidatos = [];
        [obterNotas(), obterOcultos()].forEach(dict => {
            Object.entries(dict || {}).forEach(([u, item]) => {
                if (u === url || (id && extrairAdId(u) === id)) candidatos.push(item);
            });
        });
        try {
            const banco = GM_getValue(CHAVE_BANCO, null);
            Object.entries((banco && banco.itens) || {}).forEach(([u, r]) => {
                if (u === url || (id && (extrairAdId(u) === id || String(r.id || '') === id))) candidatos.push(r);
            });
        } catch (e) { /* banco é só cópia de recuperação */ }
        return melhorObservacao(candidatos);
    }
    // Texto novo vazio não apaga: devolve a existente, salvo limpeza
    // explícita (opcoes.apagarObservacao).
    function preservarObservacao(nova, url, opcoes) {
        if (nova && String(nova).trim()) return String(nova);
        if (opcoes && opcoes.apagarObservacao) return '';
        return observacaoExistente(url).texto;
    }
    // v0.57.39: grupo de pesquisa que não se perde (print 23/12:
    // mover pra em contato a partir da página do anúncio gravava
    // query "geral" — a query da URL aberta — por cima do grupo
    // salvo, e ao voltar pra Interesse o card caía no GERAL).
    // "geral"/vazia nunca sobrescreve grupo salvo, igual observação.
    function queryValidaDe(...candidatos) {
        for (const c of candidatos) {
            const q = c && typeof c === 'object' ? c.query : c;
            if (q && String(q).trim() && String(q).trim().toLowerCase() !== 'geral') {
                return String(q).trim().toLowerCase();
            }
        }
        return '';
    }
    function queryExistente(url) {
        const id = extrairAdId(url);
        const candidatos = [];
        [obterNotas(), obterOcultos()].forEach(dict => {
            Object.entries(dict || {}).forEach(([u, item]) => {
                if (u === url || (id && extrairAdId(u) === id)) candidatos.push(item);
            });
        });
        try {
            const banco = GM_getValue(CHAVE_BANCO, null);
            Object.entries((banco && banco.itens) || {}).forEach(([u, r]) => {
                if (u === url || (id && (extrairAdId(u) === id || String(r.id || '') === id))) candidatos.push(r);
            });
        } catch (e) { /* banco é só cópia de recuperação */ }
        return queryValidaDe(...candidatos);
    }
    function preservarQuery(nova, url, atual) {
        return queryValidaDe(nova, atual) || queryExistente(url) || 'geral';
    }
    // Recuperação de quem já caiu em GERAL: banco, histórico
    // ("Movido para a lista X" do seletor de grupo) ou modelo salvo.
    function queryRecuperavel(item, copiaBanco) {
        const doBanco = queryValidaDe(copiaBanco);
        if (doBanco) return doBanco;
        const hist = [...((item && item.historico) || []), ...((copiaBanco && copiaBanco.historico) || [])];
        for (let i = hist.length - 1; i >= 0; i--) {
            const m = String(hist[i]).match(/Movido para a lista\s+(.+)$/i);
            if (m && m[1].trim().toLowerCase() !== 'geral') return m[1].trim().toLowerCase();
        }
        const modelo = (item && item.modeloSalvo) || (copiaBanco && copiaBanco.modeloSalvo) || '';
        if (modelo && String(modelo).trim()) return String(modelo).trim().toLowerCase();
        return '';
    }
    function carimbosObs(dados, atual, textoFinal) {
        const exist = melhorObservacao([dados, atual]);
        let em = exist.em || null;
        let apagadaEm = exist.apagadaEm || null;
        if (textoFinal && textoFinal.trim()) {
            if (textoFinal !== obsDeItem(atual) && !(dados && obsEmDeItem(dados))) {
                em = Date.now();
            }
            apagadaEm = null;
        }
        return {
            obsEm: em ? new Date(em).toISOString() : null,
            observacaoApagadaEm: apagadaEm ? new Date(apagadaEm).toISOString() : null
        };
    }

    // =====================================================================
    // STATUS NA CASA (v0.57.41, arquitetura aprovada): registro único por
    // id canônico; a casa é Interesse (CHAVE_NOTAS), agrupada por
    // modelo/query. Contato 💬 e gelada 🧊 deixam de ser listas-casa e
    // viram `status` do registro: 'interesse' (livre, sem tag) |
    // 'contato' | 'gelada', com `statusEm` (entrada no status) e
    // `denunciadoEm` (ou null). geladoMotivo/contatoMotivo e
    // geladoEm/contatoEm legados são mantidos. Ocultos continua lista
    // separada (não é status); vendido/excluído é estado de verificação
    // (indisponivel/vendido), não status. Migração automática ao abrir:
    // quem morava nas listas legadas em contato/gelada entra na casa com
    // o status correspondente e statusEm = contatoEm/geladoEm/listaEm
    // existente; grupo/query restaurado de banco/histórico/modelo
    // (travas v0.57.38/39: observação vazia e query 'geral' nunca
    // sobrescrevem). Depois da migração as chaves legadas ficam vazias.
    // =====================================================================
    const STATUS_CASA = ['interesse', 'contato', 'gelada'];
    function statusCasaDe(item, listaLegada) {
        const bruto = item && (item.status || item.status_casa || item.statusCasa);
        const s = String(bruto || '').trim().toLowerCase();
        if (s === 'contato' || s === 'em_contato' || s === 'em contato') return 'contato';
        if (s === 'gelada' || s === 'gelado' || s === 'gelados') return 'gelada';
        if (s === 'interesse') return 'interesse';
        if (listaLegada === 'contato' || listaLegada === 'em_contato') return 'contato';
        if (listaLegada === 'gelada' || listaLegada === 'gelados') return 'gelada';
        return 'interesse';
    }
    function statusEmDe(item, status) {
        if (!item) return 0;
        const st = status || statusCasaDe(item);
        const candidatos = [item.statusEm, item.status_em,
            st === 'contato' ? (item.contatoEm || item.contato_em) : null,
            st === 'gelada' ? (item.geladoEm || item.gelado_em) : null,
            item.listaEm, item.lista_em];
        for (const v of candidatos) {
            const t = Date.parse(v || '');
            if (t) return t;
        }
        return 0;
    }
    function denunciadoEmDe(item) {
        if (!item) return 0;
        return Date.parse(item.denunciadoEm || item.denunciado_em || '') || 0;
    }
    function linkConversaDe(item) {
        if (!item) return '';
        for (const v of [item.threadUrl, item.conversaUrl, item.thread_url, item.conversa_url, item.linkConversa]) {
            if (v && /^https?:\/\//.test(String(v))) return String(v);
        }
        return '';
    }
    // Registro da casa normalizado: texto/comentario sincronizados (a
    // casa usa texto; subconjuntos legados leem comentario), status/
    // statusEm/denunciadoEm sempre presentes, legados preservados.
    function normalizarRegistroCasa(item, status, statusEmMs) {
        const base = { ...(item || {}) };
        const st = status || statusCasaDe(base);
        const obs = obsDeItem(base);
        const emMs = statusEmMs || statusEmDe(base, st);
        const emIso = emMs ? new Date(emMs).toISOString() : null;
        base.texto = obs;
        base.comentario = obs;
        base.status = st;
        base.statusEm = emIso;
        base.denunciadoEm = denunciadoEmDe(base) ? new Date(denunciadoEmDe(base)).toISOString() : null;
        base.geladoMotivo = base.geladoMotivo || base.gelado_motivo || '';
        base.contatoMotivo = base.contatoMotivo || base.contato_motivo || '';
        if (st === 'gelada') base.geladoEm = emIso || base.geladoEm || base.gelado_em || null;
        else base.geladoEm = base.geladoEm || base.gelado_em || null;
        if (st === 'contato') base.contatoEm = emIso || base.contatoEm || base.contato_em || null;
        else base.contatoEm = base.contatoEm || base.contato_em || null;
        delete base.gelado_motivo; delete base.contato_motivo;
        delete base.gelado_em; delete base.contato_em;
        delete base.status_em; delete base.denunciado_em; delete base.status_casa;
        const conversa = linkConversaDe(base);
        if (conversa) base.threadUrl = conversa;
        if (!base.query) base.query = 'geral';
        if (!Array.isArray(base.historico)) base.historico = [];
        return base;
    }
    // Funde candidatos do mesmo id canônico num registro só da casa.
    // Status mais novo (statusEm) vence; empate: gelada > contato >
    // interesse (duplicata legada nunca derruba espera/gelada, v0.57.37).
    // Observação/grupo: travas v0.57.38/39 intactas. copiaBanco (banco
    // unificado) só recupera observação/grupo/modelo, nunca status.
    function fundirRegistrosCasa(candidatos, copiaBanco) {
        const lista = (candidatos || []).filter(c => c && c.item && typeof c.item === 'object');
        if (!lista.length) return null;
        const prioridade = { interesse: 1, contato: 2, gelada: 3 };
        const anotados = lista.map(c => {
            const status = statusCasaDe(c.item, c.lista);
            return { ...c, status, em: statusEmDe(c.item, status) };
        });
        anotados.sort((a, b) => (b.em - a.em) || (prioridade[b.status] - prioridade[a.status]));
        const venc = anotados[0];
        // Base: do mais velho pro vencedor, preenchendo o que falta;
        // campo preenchido do vencedor manda.
        const fundido = {};
        [...anotados].reverse().forEach(c => {
            Object.entries(c.item).forEach(([k, v]) => {
                if (v !== undefined && v !== null && v !== '') fundido[k] = v;
            });
        });
        Object.entries(venc.item).forEach(([k, v]) => {
            if (v !== undefined && v !== null && v !== '') fundido[k] = v;
        });
        const historico = [];
        [...anotados].reverse().forEach(c => (c.item.historico || []).forEach(h => {
            if (!historico.includes(h)) historico.push(h);
        }));
        if (copiaBanco && Array.isArray(copiaBanco.historico)) {
            copiaBanco.historico.forEach(h => { if (!historico.includes(h)) historico.push(h); });
        }
        fundido.historico = historico;
        const melhorObs = melhorObservacao([...lista.map(c => c.item), copiaBanco]);
        fundido.texto = melhorObs.texto;
        fundido.comentario = melhorObs.texto;
        fundido.obsEm = melhorObs.em ? new Date(melhorObs.em).toISOString() : (fundido.obsEm || null);
        fundido.observacaoApagadaEm = melhorObs.apagadaEm ? new Date(melhorObs.apagadaEm).toISOString() : null;
        fundido.query = queryValidaDe(...lista.map(c => c.item), copiaBanco)
            || queryRecuperavel(fundido, copiaBanco) || fundido.query || 'geral';
        if (!queryValidaDe(fundido.query)) fundido.query = 'geral';
        if (anotados.some(c => c.item.vendido)) { fundido.vendido = true; fundido.indisponivel = true; }
        else if (anotados.some(c => c.item.indisponivel) && venc.item.indisponivel) fundido.indisponivel = true;
        const denunciadoMs = Math.max(0, ...lista.map(c => denunciadoEmDe(c.item)));
        fundido.denunciadoEm = denunciadoMs ? new Date(denunciadoMs).toISOString() : null;
        const conversa = lista.map(c => linkConversaDe(c.item)).find(Boolean) || linkConversaDe(copiaBanco);
        if (conversa) fundido.threadUrl = conversa;
        if (!fundido.modeloSalvo && copiaBanco && copiaBanco.modeloSalvo) fundido.modeloSalvo = copiaBanco.modeloSalvo;
        if (!fundido.tituloOriginal && copiaBanco && copiaBanco.tituloOriginal) fundido.tituloOriginal = copiaBanco.tituloOriginal;
        return normalizarRegistroCasa(fundido, venc.status, venc.em);
    }
    function obterGelados() {
        const saida = {};
        Object.entries(obterNotas()).forEach(([url, item]) => {
            if (statusCasaDe(item) === 'gelada') saida[url] = item;
        });
        return saida;
    }
    function obterEmContato() {
        const saida = {};
        Object.entries(obterNotas()).forEach(([url, item]) => {
            if (statusCasaDe(item) === 'contato') saida[url] = item;
        });
        return saida;
    }
    function contadoresStatusCasa(notas) {
        const dict = notas || obterNotas();
        const cont = { todos: 0, interesse: 0, contato: 0, gelada: 0, vendidos: 0, excluidos: 0 };
        Object.values(dict || {}).forEach(item => {
            if (!item || typeof item !== 'object') return;
            cont.todos++;
            cont[statusCasaDe(item)]++;
            if (item.indisponivel) {
                const vendido = item.vendido === true ||
                    (item.historico && item.historico.some(h => String(h).includes('VENDIDO')));
                if (vendido) cont.vendidos++; else cont.excluidos++;
            }
        });
        return cont;
    }
    // Filtro aglomerado da barra de status (puro, testável): contato/
    // gelada/vendidos/excluídos juntam todos os modelos e ordenam por
    // statusEm mais antigo primeiro (quem espera há mais tempo no topo).
    function filtrarCasaPorStatus(entradas, filtro) {
        const lista = (entradas || []).filter(e => e && e.item);
        const ehVendido = (item) => item.vendido === true ||
            (item.historico && item.historico.some(h => String(h).includes('VENDIDO')));
        let saida;
        if (filtro === 'contato' || filtro === 'gelada' || filtro === 'interesse') {
            saida = lista.filter(e => statusCasaDe(e.item) === filtro);
        } else if (filtro === 'vendidos') {
            saida = lista.filter(e => e.item.indisponivel && ehVendido(e.item));
        } else if (filtro === 'excluidos') {
            saida = lista.filter(e => e.item.indisponivel && !ehVendido(e.item));
        } else {
            saida = lista.slice();
        }
        if (['contato', 'gelada', 'vendidos', 'excluidos'].includes(filtro)) {
            const carimbo = (e) => statusEmDe(e.item) || carimboMovimento(e.item) || 0;
            saida.sort((a, b) => (carimbo(a) - carimbo(b)) ||
                String(a.item.titulo || '').localeCompare(String(b.item.titulo || ''), 'pt-BR'));
        }
        return saida;
    }
    // Agrupa por modelo/query; GERAL só genuíno e sempre por último.
    // Dentro do grupo: statusEm antigo primeiro nos filtros de status;
    // nos demais, criação mais nova primeiro (como hoje).
    function agruparCasaPorModelo(entradas, ordenarPorStatusEm) {
        const mapa = new Map();
        (entradas || []).forEach(e => {
            const q = queryValidaDe(e.item) ? String(e.item.query).trim().toUpperCase() : 'GERAL';
            if (!mapa.has(q)) mapa.set(q, []);
            mapa.get(q).push(e);
        });
        const grupos = [...mapa.entries()].map(([nome, itens]) => {
            const ordenados = itens.slice();
            if (ordenarPorStatusEm) {
                const carimbo = (e) => statusEmDe(e.item) || carimboMovimento(e.item) || 0;
                ordenados.sort((a, b) => carimbo(a) - carimbo(b));
            } else {
                ordenados.sort((a, b) => obterCriacaoTimestamp(b.item) - obterCriacaoTimestamp(a.item));
            }
            return { nome, itens: ordenados };
        });
        grupos.sort((a, b) => {
            if (a.nome === 'GERAL') return 1;
            if (b.nome === 'GERAL') return -1;
            return a.nome.localeCompare(b.nome, 'pt-BR');
        });
        return grupos;
    }
    function diasSemResposta(item, agoraMs) {
        const em = statusEmDe(item);
        if (!em) return null;
        return Math.max(0, Math.floor(((agoraMs || Date.now()) - em) / 86400000));
    }
    function dataCurtaStatus(iso) {
        const t = Date.parse(iso || '');
        if (!t) return '';
        return new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    }

    // v0.57.37: guardas/deletes por URL exata deixavam variante do
    // mesmo anúncio escapar. Toda entrada de mover/salvar/ocultar
    // normaliza a chave pelo id canônico (casa + ocultos) antes de
    // qualquer guarda; a migração de status roda antes, então variante
    // legada em contato/gelada já virou registro da casa.
    function normalizarChaveAnuncio(url) {
        try { migrarStatusCasa(); } catch (e) { /* migração nunca trava a ação */ }
        const limpa = cleanAdUrl(url);
        const id = extrairAdId(url);
        if (!id) return limpa;
        [CHAVE_NOTAS, CHAVE_OCULTOS].forEach(chave => {
            const dict = GM_getValue(chave, {}) || {};
            let mudou = false;
            Object.keys(dict).forEach(u => {
                if (u !== limpa && extrairAdId(u) === id) {
                    if (!dict[limpa]) dict[limpa] = dict[u];
                    else if (chave === CHAVE_NOTAS) {
                        dict[limpa] = fundirRegistrosCasa([
                            { url: limpa, item: dict[limpa] }, { url: u, item: dict[u] }
                        ]) || dict[limpa];
                    } else {
                        const melhor = melhorObservacao([dict[limpa], dict[u]]);
                        if (melhor.texto) {
                            dict[limpa].comentario = melhor.texto;
                            if (melhor.em) dict[limpa].obsEm = new Date(melhor.em).toISOString();
                        }
                        dict[limpa].historico = [...new Set([...(dict[limpa].historico || []), ...(dict[u].historico || [])])];
                        dict[limpa].query = queryValidaDe(dict[limpa], dict[u]) || dict[limpa].query || 'geral';
                    }
                    delete dict[u];
                    mudou = true;
                }
            });
            if (mudou) GM_setValue(chave, dict);
        });
        return limpa;
    }

    const LISTAS_UNICAS = [
        ['notas', CHAVE_NOTAS, 1], ['ocultos', CHAVE_OCULTOS, 2],
        ['contato', CHAVE_EM_CONTATO, 3], ['gelados', CHAVE_GELADOS, 4]
    ];
    function carimboMovimento(item) {
        let maior = 0;
        [item && item.listaEm, item && item.geladoEm, item && item.contatoEm,
         item && item.statusEm, item && item.status_em].forEach(v => {
            const t = Date.parse(v || '');
            if (t && t > maior) maior = t;
        });
        ((item && item.historico) || []).forEach(h => {
            const m = String(h).match(/^\[(\d{2})\/(\d{2}) (\d{2}):(\d{2})\].*(Movido|Saiu da lista|VENDIDO|Registrado|status|Denunciado)/i);
            if (!m) return;
            const agora = new Date();
            let t = new Date(agora.getFullYear(), +m[2] - 1, +m[1], +m[3], +m[4]).getTime();
            if (t > agora.getTime() + 86400000) t = new Date(agora.getFullYear() - 1, +m[2] - 1, +m[1], +m[3], +m[4]).getTime();
            if (t > maior) maior = t;
        });
        return maior;
    }
    let ultimoCarimboLista = 0;
    function agoraLista() {
        ultimoCarimboLista = Math.max(Date.now(), ultimoCarimboLista + 1);
        return new Date(ultimoCarimboLista).toISOString();
    }
    // Migração automática (idempotente, roda na abertura e no funil
    // limparDuplicatasListas/sincronizarBanco): listas legadas em
    // contato/gelada viram status na casa; duplicata casa x ocultos
    // resolve uma-lista-só (contato/gelada vencem ocultos; interesse x
    // ocultos vence o movimento mais novo). Só grava se mudou.
    let migrandoStatusCasa = false;
    // v0.57.43: migração completa uma vez por sessão (abertura);
    // forçada só em importação/pacote. Antes rodava a cada ação via
    // normalizarChaveAnuncio/sincronizarBanco e era o delay do clique.
    let migracaoStatusCasaFeita = false;
    function migrarStatusCasa(forcar) {
        if (migracaoStatusCasaFeita && !forcar) return { migrados: 0, total: 0, cache: true };
        if (migrandoStatusCasa) return { migrados: 0, total: Object.keys(obterNotas()).length };
        migrandoStatusCasa = true;
        try {
            const notas = obterNotas(), ocultos = obterOcultos();
            const geladosLegado = obterGeladosLegado(), contatoLegado = obterEmContatoLegado();
            let copiaBancoPorId = {};
            try {
                const banco = GM_getValue(CHAVE_BANCO, null);
                Object.entries((banco && banco.itens) || {}).forEach(([u, r]) => {
                    copiaBancoPorId[extrairAdId(u) || u] = r;
                });
            } catch (e) { /* banco é só cópia de recuperação */ }
            const grupos = new Map(); // chave canônica -> {casa:[], ocultos:[]}
            const registrar = (url, item, lista) => {
                if (!item || typeof item !== 'object') return;
                const id = extrairAdId(url);
                const chave = id ? 'i' + id : 'u' + cleanAdUrl(url);
                if (!grupos.has(chave)) grupos.set(chave, { casa: [], ocultos: [] });
                const alvo = lista === 'ocultos' ? grupos.get(chave).ocultos : grupos.get(chave).casa;
                alvo.push({ url: cleanAdUrl(url), item, lista });
            };
            Object.entries(notas).forEach(([url, item]) => registrar(url, item, 'interesse'));
            Object.entries(contatoLegado).forEach(([url, item]) => registrar(url, item, 'contato'));
            Object.entries(geladosLegado).forEach(([url, item]) => registrar(url, item, 'gelada'));
            Object.entries(ocultos).forEach(([url, item]) => registrar(url, item, 'ocultos'));
            const novasNotas = {}, novosOcultos = {};
            let migrados = 0;
            grupos.forEach((grupo, chave) => {
                const id = chave.startsWith('i') ? chave.slice(1) : null;
                const copia = id ? copiaBancoPorId[id] : null;
                let registroCasa = grupo.casa.length ? fundirRegistrosCasa(grupo.casa, copia) : null;
                let registroOculto = null;
                if (grupo.ocultos.length) {
                    const ordenados = grupo.ocultos.slice()
                        .sort((a, b) => carimboMovimento(b.item) - carimboMovimento(a.item));
                    registroOculto = { ...ordenados[0].item };
                    const melhorObs = melhorObservacao(grupo.ocultos.map(c => c.item));
                    if (melhorObs.texto) registroOculto.comentario = melhorObs.texto;
                    registroOculto.query = queryValidaDe(...grupo.ocultos.map(c => c.item), copia)
                        || registroOculto.query || 'geral';
                    registroOculto = { url: ordenados[0].url, item: registroOculto };
                }
                if (registroCasa && registroOculto) {
                    const statusCasa = statusCasaDe(registroCasa);
                    const carimboCasa = statusEmDe(registroCasa) || carimboMovimento(registroCasa);
                    const carimboOculto = carimboMovimento(registroOculto.item);
                    if (statusCasa === 'interesse' && carimboOculto > carimboCasa) {
                        registroCasa = null; // oculto mais novo vence interesse livre
                    } else {
                        // Casa vence, mas observação/grupo do oculto não somem.
                        registroCasa = fundirRegistrosCasa([
                            { url: grupo.casa[0].url, item: registroCasa },
                            { url: registroOculto.url, item: { ...registroOculto.item, texto: registroOculto.item.comentario }, lista: statusCasa }
                        ]) || registroCasa;
                        registroCasa = normalizarRegistroCasa(registroCasa, statusCasa,
                            statusEmDe(registroCasa, statusCasa));
                        registroOculto = null;
                    }
                }
                if (registroCasa) {
                    const urlCasa = cleanAdUrl((grupo.casa.find(c => statusCasaDe(c.item, c.lista) === statusCasaDe(registroCasa)) || grupo.casa[0]).url);
                    novasNotas[urlCasa] = registroCasa;
                    if (grupo.casa.some(c => c.lista === 'contato' || c.lista === 'gelada')) migrados++;
                }
                if (registroOculto) novosOcultos[registroOculto.url] = registroOculto.item;
            });
            // v0.57.43: mudança detectada por registro (JSON direto,
            // sem o stringify estável recursivo ordenado dos dicts
            // inteiros). Ordem de chaves diferente pode gravar à toa
            // uma vez — inofensivo; conteúdo igual não grava.
            const dictMudou = (antes, depois) => {
                const chavesAntes = Object.keys(antes), chavesDepois = Object.keys(depois);
                if (chavesAntes.length !== chavesDepois.length) return true;
                return chavesDepois.some(u => !(u in antes) ||
                    JSON.stringify(antes[u]) !== JSON.stringify(depois[u]));
            };
            let mudou = false;
            if (dictMudou(notas, novasNotas)) { GM_setValue(CHAVE_NOTAS, novasNotas); mudou = true; }
            if (dictMudou(ocultos, novosOcultos)) { GM_setValue(CHAVE_OCULTOS, novosOcultos); mudou = true; }
            if (Object.keys(geladosLegado).length) { GM_setValue(CHAVE_GELADOS, {}); mudou = true; }
            if (Object.keys(contatoLegado).length) { GM_setValue(CHAVE_EM_CONTATO, {}); mudou = true; }
            if (mudou) {
                try { agendarSyncSalvos('migracao-status'); } catch (e) { /* sync é acessório */ }
            }
            migracaoStatusCasaFeita = true;
            return { migrados, total: Object.keys(novasNotas).length, mudou };
        } finally { migrandoStatusCasa = false; }
    }
    // Nome antigo mantido: é o funil chamado na abertura, no
    // sincronizarBanco, na importação e antes do pacote — agora ele
    // migra status + limpa duplicata casa/ocultos numa passada só.
    function limparDuplicatasListas(forcar) {
        const resultado = migrarStatusCasa(forcar);
        return resultado.migrados || 0;
    }
    function obterTermosSalvos() { return GM_getValue(CHAVE_TERMOS, ''); }
    function obterApenasInteresse() { return GM_getValue(CHAVE_APENAS_INTERESSE, false); }
    function obterAbaPrincipal() { return GM_getValue(CHAVE_ABA_PRINCIPAL, 'filtros'); }
    function obterSubAbaFiltros() { return GM_getValue(CHAVE_SUB_ABA_FILTROS, 'palavras'); }
    function obterSubAbaListas() { return GM_getValue(CHAVE_SUB_ABA_LISTAS, 'interesse'); }
    function obterFiltroAtivo() { return GM_getValue(CHAVE_FILTRO_ATIVO, true); }
    function obterOcultarDistantes() { return GM_getValue(CHAVE_OCULTAR_DISTANTES, true); }
    function obterFiltrosNomeados() { return GM_getValue(CHAVE_FILTROS_NOMEADOS, {}); }
    function obterPesquisasSalvas() { return GM_getValue(CHAVE_PESQUISAS_SALVAS, {}); }

    // =====================================================================
    // UTILITÁRIOS & DATAS / ORDENAÇÃO
    // =====================================================================
    function obterQueryAtualDaUrl() {
        try {
            const urlParams = new URLSearchParams(window.location.search);
            const q = urlParams.get('query');
            if (q && q.trim() !== '') {
                return q.trim().toLowerCase();
            }
        } catch (e) {}
        return 'geral';
    }

    function esc(valor) {
        return String(valor === undefined || valor === null ? '' : valor)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function estaNoMarketplace() {
        return window.location.pathname.startsWith('/marketplace');
    }

    function dataFormatada() {
        const d = new Date();
        const p = (n) => String(n).padStart(2, '0');
        return `${p(d.getDate())}/${p(d.getMonth() + 1)} ${p(d.getHours())}:${p(d.getMinutes())}`;
    }

    function parseDataHistorico(str) {
        if (!str) return 0;
        const m = str.match(/\[?(\d{2})\/(\d{2})\s+(\d{2}):(\d{2})\]?/);
        if (!m) return 0;
        const [, d, mo, h, mi] = m;
        const year = new Date().getFullYear();
        return new Date(year, parseInt(mo, 10) - 1, parseInt(d, 10), parseInt(h, 10), parseInt(mi, 10)).getTime();
    }

    function obterUltimaModificacaoTimestamp(item) {
        if (!item.historico || item.historico.length === 0) return 0;
        return parseDataHistorico(item.historico[item.historico.length - 1]);
    }

    function obterCriacaoTimestamp(item) {
        if (!item.historico || item.historico.length === 0) return 0;
        return parseDataHistorico(item.historico[0]);
    }

    function normalizeText(text) {
        return (text || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    }

    function parseExcludeTerms(query) {
        return normalizeText(query)
            .split(/[\n,]+/)
            .map(t => t.trim().replace(/^"|"$/g, '').replace(/^-+/, ''))
            .filter(t => t.length > 0);
    }

    // =====================================================================
    // ROBUSTEZ (v0.57.3): seletores com fallback em cadeia, isolamento por
    // módulo e diagnóstico de saúde. Se o Facebook mudar um seletor, o
    // Helper degrada um módulo/âncora por vez em vez de quebrar inteiro,
    // e o painel mostra qual âncora caiu pra qual estratégia.
    // =====================================================================
    const SAUDE_HELPER = { ancoras: {}, modulos: {}, assinatura: '' };

    // estado: 'ok' (estratégia principal) | 'fallback' (alternativa funcionou)
    //         'falhou' (nenhuma funcionou) | 'ausente' (não se aplica aqui)
    function registrarAncora(nome, estrategia, estado) {
        const atual = SAUDE_HELPER.ancoras[nome];
        if (atual && atual.estrategia === estrategia && atual.estado === estado) return;
        SAUDE_HELPER.ancoras[nome] = { estrategia, estado, quando: Date.now() };
        atualizarIndicadorSaude();
    }

    function moduloSaude(nome, rotulo) {
        if (!SAUDE_HELPER.modulos[nome]) {
            SAUDE_HELPER.modulos[nome] = { rotulo, errosSeguidos: 0, totalErros: 0, desligado: false, ultimoErro: '' };
        }
        return SAUDE_HELPER.modulos[nome];
    }

    // Executa um módulo isolado: erro não derruba os outros nem o painel.
    // Erro repetido (3 seguidos) desliga só aquele módulo nesta sessão.
    function executarModulo(nome, rotulo, fn, opcoes = {}) {
        const m = moduloSaude(nome, rotulo);
        if (m.desligado) return opcoes.fallback;
        const registrarErro = (e) => {
            m.errosSeguidos++; m.totalErros++;
            m.ultimoErro = String((e && e.message) || e || 'erro').slice(0, 120);
            if (m.totalErros <= 3) console.warn(`[Marketplace Helper] módulo ${rotulo}:`, e);
            const limite = opcoes.limiteErros == null ? 3 : opcoes.limiteErros;
            if (m.errosSeguidos >= limite && !m.desligado) {
                m.desligado = true;
                console.warn(`[Marketplace Helper] módulo ${rotulo} desligado nesta sessão após erros repetidos.`);
                notificar(`Módulo ${rotulo} desligado nesta sessão após erros repetidos (${m.ultimoErro}). O resto do Helper continua.`, 'erro');
                if (opcoes.aoDesligar) { try { opcoes.aoDesligar(); } catch (_) {} }
            }
            atualizarIndicadorSaude();
            return opcoes.fallback;
        };
        try {
            const r = fn();
            if (r && typeof r.then === 'function') {
                return r.then(v => { m.errosSeguidos = 0; atualizarIndicadorSaude(); return v; }, registrarErro);
            }
            if (m.errosSeguidos) { m.errosSeguidos = 0; atualizarIndicadorSaude(); }
            return r;
        } catch (e) {
            return registrarErro(e);
        }
    }

    function saudeDegradada() {
        const ancoraRuim = Object.values(SAUDE_HELPER.ancoras)
            .some(a => a.estado === 'falhou' || a.estado === 'fallback');
        const moduloRuim = Object.values(SAUDE_HELPER.modulos)
            .some(m => m.desligado || m.errosSeguidos > 0);
        return ancoraRuim || moduloRuim;
    }

    // Indicador discreto no topo do painel; clique abre o detalhe pra print.
    // Só redesenha quando a assinatura muda (nada de custo por ciclo).
    function atualizarIndicadorSaude() {
        const btn = document.getElementById('btn-saude-helper');
        if (!btn) return;
        const degradado = saudeDegradada();
        const linhas = [];
        const rotulosAncora = {
            cards: 'Cards da grade', precoCard: 'Preço do card', tituloCard: 'Título do card',
            imagemCard: 'Imagem do card', distante: 'Cabeçalho distante',
            painelAberto: 'Painel do anúncio', precoAberto: 'Preço do anúncio aberto',
            botoesAcao: 'Botões de ação', vendedor: 'Link do vendedor'
        };
        for (const [nome, a] of Object.entries(SAUDE_HELPER.ancoras)) {
            const icone = a.estado === 'ok' ? '🟢' : a.estado === 'fallback' ? '🟡' : a.estado === 'falhou' ? '🔴' : '⚪';
            linhas.push(`${icone} ${rotulosAncora[nome] || nome}: ${a.estrategia}`);
        }
        for (const m of Object.values(SAUDE_HELPER.modulos)) {
            if (m.desligado) linhas.push(`🔴 Módulo ${m.rotulo}: desligado nesta sessão (${m.ultimoErro})`);
            else if (m.errosSeguidos > 0) linhas.push(`🟡 Módulo ${m.rotulo}: ${m.errosSeguidos} erro(s) seguido(s) (${m.ultimoErro})`);
        }
        const assinatura = (degradado ? 'D' : 'O') + '|' + linhas.join('|');
        if (assinatura === SAUDE_HELPER.assinatura) return;
        SAUDE_HELPER.assinatura = assinatura;
        btn.textContent = degradado ? '🟡 degradado' : '🟢 seletores OK';
        btn.title = degradado
            ? 'Alguma âncora caiu pra estratégia alternativa ou um módulo falhou. Clique pra ver qual.'
            : 'Todas as âncoras do Facebook respondendo na estratégia principal. Clique pra detalhar.';
        const detalhe = document.getElementById('helper-saude-detalhes');
        if (detalhe) {
            detalhe.innerHTML = linhas.length
                ? linhas.map(l => `<div>${esc(l)}</div>`).join('')
                : '<div>🟢 Nenhuma âncora verificada ainda nesta página.</div>';
        }
    }

    // ---- Cadeias de fallback das âncoras críticas ----
    // Links de anúncio: href semântico é a âncora mais estável do Facebook.
    function linksAnuncio(raiz) {
        const escopo = raiz || document;
        let links = Array.from(escopo.querySelectorAll('a[href*="/marketplace/item/"]'));
        if (links.length) { registrarAncora('cards', 'href /marketplace/item/', 'ok'); return links; }
        links = Array.from(escopo.querySelectorAll('a[href*="marketplace"][href*="item"]'))
            .filter(a => extrairAdId(a.getAttribute('href') || ''));
        if (links.length) { registrarAncora('cards', 'href marketplace+item (fallback)', 'fallback'); return links; }
        links = Array.from(escopo.querySelectorAll('a[href]'))
            .filter(a => /\/marketplace\/item\/\d+/.test(a.getAttribute('href') || ''));
        if (links.length) { registrarAncora('cards', 'href com id de item (fallback)', 'fallback'); return links; }
        registrarAncora('cards', 'nenhum link de anúncio na página', 'ausente');
        return links;
    }

    // v0.57.9: card sem <img> NÃO é falha de seletor — pode ser lazy-load
    // ainda não carregado, anúncio sem foto ou imagem em background/video.
    // Antes, UM card sem imagem pintava a âncora de vermelho e o painel
    // ficava "degradado" mesmo com o resto verde (print do Pedro).
    // Agora: tenta img -> picture/source -> video[poster] -> background;
    // a saúde só degrada se a MAIORIA dos cards recentes estiver sem
    // imagem (aí sim o Facebook mudou a estrutura).
    const IMAGEM_CARD_STATS = { ok: 0, sem: 0 };
    function registrarImagemCard(achou, estrategia) {
        if (achou) IMAGEM_CARD_STATS.ok++; else IMAGEM_CARD_STATS.sem++;
        const total = IMAGEM_CARD_STATS.ok + IMAGEM_CARD_STATS.sem;
        if (achou) {
            registrarAncora('imagemCard', estrategia, estrategia.includes('fallback') ? 'fallback' : 'ok');
        } else if (total >= 8 && IMAGEM_CARD_STATS.sem > IMAGEM_CARD_STATS.ok) {
            registrarAncora('imagemCard', `maioria dos cards sem imagem (${IMAGEM_CARD_STATS.sem}/${total})`, 'falhou');
        } else if (!SAUDE_HELPER.ancoras.imagemCard) {
            registrarAncora('imagemCard', 'aguardando cards com imagem', 'ausente');
        }
        // Card isolado sem imagem não sobrescreve um estado bom anterior.
    }
    function imagemDoCard(link, card) {
        let img = link ? link.querySelector('img') : null;
        if (img) { registrarImagemCard(true, 'img dentro do link'); return img; }
        img = card ? card.querySelector('img') : null;
        if (img) { registrarImagemCard(true, 'img dentro do card (fallback)'); return img; }
        const escopo = card || link;
        if (escopo) {
            const fonte = escopo.querySelector('picture source[srcset], video[poster]');
            if (fonte) {
                const url = fonte.getAttribute('poster') || (fonte.getAttribute('srcset') || '').split(/[ ,]/)[0];
                if (url) { registrarImagemCard(true, 'picture/video (fallback)'); return { src: url, alt: '', parentElement: fonte.parentElement }; }
            }
            for (const el of escopo.querySelectorAll('[style*="background"]')) {
                const m = (el.getAttribute('style') || '').match(/url\(["']?([^"')]+)["']?\)/);
                if (m) { registrarImagemCard(true, 'background-image (fallback)'); return { src: m[1], alt: '', parentElement: el }; }
            }
        }
        registrarImagemCard(false);
        return null;
    }

    // Preço do card: regex no texto (atual) -> span exato -> aria-label.
    function extrairPrecoCard(card, textoCard) {
        const porTexto = extrairPrecoRegex(textoCard || '');
        if (porTexto) { registrarAncora('precoCard', 'R$ no texto do card', 'ok'); return porTexto; }
        if (card) {
            for (const el of card.querySelectorAll('span[dir="auto"], span, div')) {
                const t = (el.textContent || '').replace(/ /g, ' ').trim();
                if (/^R\$\s?[\d.,]+$/.test(t)) {
                    registrarAncora('precoCard', 'span exato de preço (fallback)', 'fallback');
                    return formatarETratarPreco(t);
                }
            }
            const rotulo = card.querySelector('[aria-label*="R$"]');
            if (rotulo) {
                const p = extrairPrecoRegex(rotulo.getAttribute('aria-label') || '');
                if (p) { registrarAncora('precoCard', 'aria-label com preço (fallback)', 'fallback'); return p; }
            }
        }
        registrarAncora('precoCard', 'preço não encontrado no card', 'falhou');
        return '';
    }

    // Botões de ação do anúncio aberto. No DOM real (print do Pedro):
    // "Enviar mensagem" é botão largo com ícone + texto, Salvar é ícone
    // de marcador, Compartilhar é seta e há "..." — os de ícone podem
    // não ter aria-label nem texto. Reconhecimento em camadas:
    // 1) aria-label/title do botão ou de filho (svg/img);
    // 2) texto visível curto ("Enviar mensagem", "Fazer oferta"...);
    // 3) fileira de ações: achou o botão de mensagem, os botões-ícone
    //    irmãos na mesma fileira (marcador/seta/"...") contam como ação
    //    — sem botão de mensagem por perto, ícone sozinho NÃO conta
    //    (evita falso positivo com qualquer botão de ícone da página).
    const RE_BOTAO_ACAO = /enviar mensagem|send message|salvar|save|compartilhar|share|fazer oferta|make offer/i;
    const RE_BOTAO_MENSAGEM = /enviar mensagem|send message/i;
    function rotuloBotao(el) {
        const partes = [el.getAttribute('aria-label'), el.getAttribute('title')];
        el.querySelectorAll('[aria-label], img[alt], svg[aria-label]').forEach(f => {
            partes.push(f.getAttribute('aria-label'), f.getAttribute('alt'), f.getAttribute('title'));
        });
        return partes.filter(Boolean).join(' ');
    }
    function detectarBotoesAcao(raiz) {
        if (!raiz || !raiz.querySelectorAll) return 0;
        const botoes = Array.from(raiz.querySelectorAll('[role="button"], button, a[aria-label]'))
            .filter(el => !el.closest('#janela-flutuante-mp, #painel-compra-mp'));
        let porRotulo = 0, porTexto = 0, btnMensagem = null;
        for (const el of botoes) {
            const rotulo = rotuloBotao(el);
            const texto = (el.textContent || '').replace(/\s+/g, ' ').trim();
            if (RE_BOTAO_ACAO.test(rotulo)) porRotulo++;
            else if (texto.length <= 30 && RE_BOTAO_ACAO.test(texto)) porTexto++;
            if (!btnMensagem && (RE_BOTAO_MENSAGEM.test(rotulo) ||
                (texto.length <= 30 && RE_BOTAO_MENSAGEM.test(texto)))) btnMensagem = el;
        }
        if (porRotulo) { registrarAncora('botoesAcao', 'aria-label de ação', 'ok'); return porRotulo + porTexto; }
        if (porTexto) { registrarAncora('botoesAcao', 'texto do botão (Enviar mensagem etc.)', 'ok'); return porTexto; }
        if (btnMensagem) {
            // Fileira de ações: sobe até o ancestral que reúne o botão de
            // mensagem e os ícones vizinhos, sem sair do painel do item.
            let fileira = btnMensagem.parentElement, icones = 0;
            for (let nivel = 0; nivel < 4 && fileira && fileira !== raiz; nivel++, fileira = fileira.parentElement) {
                const vizinhos = Array.from(fileira.querySelectorAll('[role="button"], button'))
                    .filter(el => el !== btnMensagem && !el.contains(btnMensagem) && !btnMensagem.contains(el));
                if (vizinhos.length >= 1 && vizinhos.length <= 5) { icones = vizinhos.length; break; }
            }
            registrarAncora('botoesAcao', `fileira de ações junto ao Enviar mensagem (+${icones} ícone(s))`, 'ok');
            return 1 + icones;
        }
        registrarAncora('botoesAcao', 'nenhum botão de ação reconhecido', 'ausente');
        return 0;
    }

    function obtainingData(obj) {
        return Object.keys(obj).map(key => ({ url: key, item: obj[key] }));
    }

    // =====================================================================
    // EXTRAÇÃO DE DADOS DO VENDEDOR (PÁGINA ABERTA)
    // =====================================================================
    function extrairDadosVendedorAoVivo() {
        try {
            let linkPerfil = document.querySelector('a[href*="/marketplace/profile/"]');
            if (linkPerfil) registrarAncora('vendedor', 'href /marketplace/profile/', 'ok');
            if (!linkPerfil) {
                linkPerfil = document.querySelector('a[href*="/profile.php?id="], a[href*="/people/"]');
                if (linkPerfil) registrarAncora('vendedor', 'href de perfil genérico (fallback)', 'fallback');
            }
            if (!linkPerfil) { registrarAncora('vendedor', 'link do vendedor não encontrado', 'ausente'); return null; }

            const hrefBruto = linkPerfil.getAttribute('href') || '';
            const urlPerfil = hrefBruto.startsWith('http') ? hrefBruto : `https://www.facebook.com${hrefBruto}`;
            const spanNome = linkPerfil.querySelector('span');
            const nomeVendedor = spanNome ? spanNome.textContent.trim() : (linkPerfil.textContent || '').trim();

            let fotoVendedor = '';
            const imgEl = linkPerfil.closest('div')?.querySelector('img') || document.querySelector('div[role="main"] img');
            if (imgEl && imgEl.src && !imgEl.src.includes('data:image')) {
                fotoVendedor = imgEl.src;
            }

            return {
                nome: nomeVendedor || 'Vendedor',
                perfil: urlPerfil,
                foto: fotoVendedor
            };
        } catch (e) {
            return null;
        }
    }

    // =====================================================================
    // PREÇO / LOCALIZAÇÃO / TÍTULO
    // =====================================================================
    function parseValorBR(str) {
        let s = (str || '').replace(/[^\d.,]/g, '').replace(/^[.,]+|[.,]+$/g, '');
        if (!s) return null;
        if (s.includes(',')) {
            s = s.replace(/\./g, '').replace(',', '.');
        } else if (/^\d{1,3}(\.\d{3})+$/.test(s)) {
            s = s.replace(/\./g, '');
        }
        const n = parseFloat(s);
        return isNaN(n) ? null : n;
    }

    function formatarNumeroBR(n) {
        const temCentavos = Math.round(n * 100) % 100 !== 0;
        return n.toLocaleString('pt-BR', {
            minimumFractionDigits: temCentavos ? 2 : 0,
            maximumFractionDigits: 2
        });
    }

    function formatarETratarPreco(textoPreco) {
        if (!textoPreco) return '';
        const limpo = String(textoPreco).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
        const match = limpo.match(/R\$\s?([\d.,]+)/i);
        if (!match) return limpo;
        const n = parseValorBR(match[1]);
        return n === null ? limpo : `R$ ${formatarNumeroBR(n)}`;
    }

    function extrairLocalizacaoRegex(texto) {
        if (!texto) return '';
        const m = texto.match(/([A-ZÀ-Ú][A-Za-zÀ-ú'’ -]{1,30}),\s?([A-Z]{2})\b/);
        return m ? `${m[1].trim()}, ${m[2]}` : '';
    }

    function extrairPrecoRegex(texto) {
        if (!texto) return '';
        const m = texto.match(/R\$\s?[\d.,]+/i);
        return m ? formatarETratarPreco(m[0]) : '';
    }

    function extrairPrecoPorXPathEspecifico(doc) {
        try {
            const xpath = "/html/body/div[1]/div/div[1]/div/div[3]/div/div/div[1]/div[1]/div[2]/div/div/div/div/div/div[1]/div[2]/div/div[2]/div/div[1]/div[1]/div[1]/div[1]/div[1]/div/span";
            const resultado = doc.evaluate(xpath, doc, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
            if (resultado && resultado.singleNodeValue) {
                const texto = resultado.singleNodeValue.textContent;
                if (texto && texto.includes('R$')) {
                    return formatarETratarPreco(texto);
                }
            }
        } catch (e) { }

        try {
            const divsPreco = doc.querySelectorAll('div.x1xmf6yo span[dir="auto"]');
            for (const span of divsPreco) {
                const t = span.textContent || '';
                if (t.includes('R$')) {
                    return formatarETratarPreco(t);
                }
            }
        } catch (e) {}

        return '';
    }

    function extrairTituloRegex(link, img, textoCard) {
        if (img && img.alt && img.alt.trim() !== '') {
            registrarAncora('tituloCard', 'alt da imagem', 'ok');
            return img.alt.trim();
        }
        const rotulo = link && (link.getAttribute('aria-label') || link.getAttribute('title') || '').trim();
        if (rotulo && rotulo.length > 2 && !/R\$/.test(rotulo)) {
            registrarAncora('tituloCard', 'aria-label do link (fallback)', 'fallback');
            return rotulo;
        }

        if (textoCard) {
            const linhas = textoCard.split('\n')
                .map(l => l.trim())
                .filter(l => l.length > 2 &&
                    !l.includes('R$') &&
                    !l.includes('·') &&
                    !l.toLowerCase().includes('grátis') &&
                    !l.toLowerCase().includes('patrocinado') &&
                    !extrairLocalizacaoRegex(l));
            if (linhas.length > 0) {
                registrarAncora('tituloCard', 'primeira linha útil do card', 'ok');
                return linhas[0];
            }
        }
        registrarAncora('tituloCard', 'título não encontrado no card', 'falhou');
        return 'Anúncio Marketplace';
    }

    function extrairAdId(url) {
        if (!url) return null;
        const match = url.match(/\/marketplace\/item\/([0-9]+)/);
        return match ? match[1] : null;
    }

    function cleanAdUrl(url) {
        const id = extrairAdId(url);
        return id ? `https://www.facebook.com/marketplace/item/${id}/` : url;
    }

    function extrairUrlAberto() {
        const match = window.location.pathname.match(/\/marketplace\/item\/\d+/);
        return match ? 'https://www.facebook.com' + match[0] + '/' : null;
    }

    // Títulos de UI do Facebook que nunca são título de anúncio
    // (painel de notificações, menus etc. têm h1 próprio e vêm antes no DOM)
    const TITULOS_UI_FACEBOOK = new Set([
        'notificações', 'notifications', 'marketplace', 'facebook', 'menu',
        'mensagens', 'messages', 'messenger', 'pesquisar', 'search',
        'início', 'inicio', 'home', 'grupos', 'groups', 'páginas', 'pages',
        'assistir', 'watch', 'amigos', 'friends', 'perfil', 'profile',
        'configurações', 'settings', 'criar publicação', 'create post',
        'seus anúncios', 'your listings', 'salvos', 'saved', 'comprar', 'vender'
    ]);

    function tituloEhUiFacebook(titulo) {
        const t = String(titulo || '').trim().toLowerCase();
        return !t || TITULOS_UI_FACEBOOK.has(t);
    }

    // Escolhe o painel do anúncio aberto entre os dialogs/main da página.
    // O primeiro div[role="dialog"] pode ser o painel de notificações;
    // o painel do item tem preço, "Enviar mensagem" e dados do vendedor.
    function selecionarRaizAnuncio(doc) {
        const candidatos = [];
        doc.querySelectorAll('div[role="dialog"], [aria-modal="true"]').forEach(d => candidatos.push(d));
        const main = doc.querySelector('[role="main"], main');
        if (main && !candidatos.includes(main)) candidatos.push(main);
        let melhor = null, melhorPontos = -1;
        for (const c of candidatos) {
            const texto = c.textContent || '';
            let pontos = 0;
            if (/R\$\s?[\d.,]+/.test(texto)) pontos += 3;
            if (/enviar mensagem|send message/i.test(texto)) pontos += 3;
            if (/fazer oferta|make offer|compartilhar|share/i.test(texto)) pontos += 1;
            if (/informações do vendedor|detalhes do vendedor|seller information/i.test(texto)) pontos += 3;
            if (/anunciado há|listed/i.test(texto)) pontos += 2;
            for (const h1 of c.querySelectorAll('h1')) {
                if (!tituloEhUiFacebook(h1.textContent)) { pontos += 2; break; }
            }
            if (pontos > melhorPontos) { melhorPontos = pontos; melhor = c; }
        }
        const raiz = melhor || main || doc.body || doc;
        if (doc === document && extrairUrlAberto()) detectarBotoesAcao(raiz);
        if (doc === document && extrairUrlAberto()) {
            if (melhor && melhor !== main) registrarAncora('painelAberto', 'dialog pontuado (preço/mensagem/vendedor)', 'ok');
            else if (main) registrarAncora('painelAberto', 'role=main', 'ok');
            else registrarAncora('painelAberto', 'só o body da página', 'falhou');
        }
        return raiz;
    }

    function extrairDadosPorH1(raiz) {
        if (!raiz) return null;
        let melhor = null, melhorPontos = -1;
        for (const h1 of raiz.querySelectorAll('h1')) {
            const h1Text = (h1.textContent || '').trim();
            if (!h1Text || tituloEhUiFacebook(h1Text)) continue;

            let titulo = h1Text.replace(/Vendido/gi, '').replace(/·/g, '').trim();
            if (!titulo || tituloEhUiFacebook(titulo)) continue;

            // Preço só conta se estiver perto do título (poucos ancestrais);
            // subir até o body inteiro faria o h1 "Notificações" casar
            // com o preço do anúncio e vencer a seleção.
            let el = h1.parentElement;
            let precoEncontrado = '';
            let nivelPreco = -1;
            for (let i = 0; i < 6 && el; i++, el = el.parentElement) {
                for (const s of el.querySelectorAll('span')) {
                    if (s.closest('a[href*="/marketplace/item/"]')) continue;
                    const t = (s.textContent || '').replace(/\u00a0/g, ' ').trim();
                    if (/^R\$\s?[\d.,]+$/.test(t)) {
                        precoEncontrado = formatarETratarPreco(t);
                        nivelPreco = i;
                        break;
                    }
                }
                if (precoEncontrado) break;
            }

            let pontos = 0;
            if (precoEncontrado) pontos += 10 - nivelPreco;
            if (titulo.length >= 8) pontos += 2;
            if (pontos > melhorPontos) {
                melhorPontos = pontos;
                melhor = { titulo, preco: precoEncontrado };
            }
        }
        return melhor;
    }

    function precoPorMeta(doc) {
        const meta = doc.querySelector('meta[property="product:price:amount"]') ||
                     doc.querySelector('meta[property="og:price:amount"]') ||
                     doc.querySelector('meta[name="twitter:data1"]');
        if (meta && meta.content) {
            const val = meta.content.trim();
            if (/^\d+([.,]\d+)?$/.test(val)) {
                const n = parseValorBR(val);
                if (n !== null) return `R$ ${formatarNumeroBR(n)}`;
            }
            const f = extrairPrecoRegex(val);
            if (f) return f;
        }
        return '';
    }

    function precoPorJson(htmlBruto, adId) {
        if (!htmlBruto || !adId) return '';
        const posIds = [];
        const idRe = new RegExp(`"${adId}"`, 'g');
        let mi;
        while ((mi = idRe.exec(htmlBruto)) !== null) posIds.push(mi.index);
        if (!posIds.length) return '';

        const re = /"(?:formatted_amount|formatted_price|price_formatted|text)"\s*:\s*"([^"]{2,40})"/g;
        let melhor = '', melhorDist = Infinity, m;
        while ((m = re.exec(htmlBruto)) !== null) {
            let txt = m[1];
            try { txt = JSON.parse(`"${m[1]}"`); } catch (e) { }
            txt = txt.replace(/\u00a0/g, ' ').trim();
            if (!/^R\$\s?[\d.,]+$/.test(txt)) continue;
            let d = Infinity;
            for (const p of posIds) {
                const x = Math.abs(p - m.index);
                if (x < d) d = x;
            }
            if (d < melhorDist) { melhorDist = d; melhor = txt; }
        }
        if (!melhor || melhorDist > 20000) return '';
        return extrairPrecoRegex(melhor);
    }

    function precoParaChecagem(doc, html, adId) {
        const pXPath = extrairPrecoPorXPathEspecifico(doc);
        if (pXPath) return pXPath;
        const pMeta = precoPorMeta(doc);
        const pJson = precoPorJson(html, adId);
        if (pMeta && pJson && pMeta !== pJson) return '';
        let preco = pMeta || pJson;
        if (!preco) {
            const d = extrairDadosPorH1(doc);
            if (d && d.preco) preco = d.preco;
        }
        return preco || '';
    }

    function precoSuspeito(antigo, novo) {
        const a = parseValorBR(String(antigo || '').replace(/^R\$/, ''));
        const b = parseValorBR(String(novo || '').replace(/^R\$/, ''));
        if (!a || !b) return false;
        const r = b / a;
        if (r >= 8 || r <= 1 / 8) return true;
        return false;
    }

    function extrairPrecoAssertivoDoc(doc, htmlBruto, aoVivo = false, adId = null) {
        const pXPath = extrairPrecoPorXPathEspecifico(doc);
        if (pXPath) {
            if (aoVivo) registrarAncora('precoAberto', 'XPath/classe conhecida', 'ok');
            return pXPath;
        }
        if (aoVivo) {
            // Semântico: span exato de preço ou aria-label dentro do painel.
            const raizSem = selecionarRaizAnuncio(doc);
            for (const el of raizSem.querySelectorAll('span[dir="auto"], span')) {
                const t = (el.textContent || '').replace(/\u00a0/g, ' ').trim();
                if (/^R\$\s?[\d.,]+$/.test(t) && !el.closest('a[href*="/marketplace/item/"]')) {
                    registrarAncora('precoAberto', 'span exato de preço (fallback)', 'fallback');
                    return formatarETratarPreco(t);
                }
            }
            const rotuloPreco = raizSem.querySelector('[aria-label*="R$"]');
            if (rotuloPreco) {
                const p = extrairPrecoRegex(rotuloPreco.getAttribute('aria-label') || '');
                if (p) {
                    registrarAncora('precoAberto', 'aria-label com preço (fallback)', 'fallback');
                    return p;
                }
            }
        }

        const raiz = selecionarRaizAnuncio(doc);
        if (aoVivo) {
            const dados = extrairDadosPorH1(raiz);
            return (dados && dados.preco) ? dados.preco : '';
        }
        const pMeta = precoPorMeta(doc);
        if (pMeta && !aoVivo) return pMeta;
        const pJson = precoPorJson(htmlBruto, adId);
        if (pJson) return pJson;
        if (!aoVivo) {
            const dados = extrairDadosPorH1(raiz);
            if (dados && dados.preco) return dados.preco;
        }
        if (pMeta) return pMeta;
        const precoTitulo = extrairPrecoRegex(doc.title);
        if (precoTitulo) return precoTitulo;
        for (const el of raiz.querySelectorAll('h1, h2, span[dir="auto"]')) {
            const txt = el.textContent || '';
            if (txt.includes('R$')) {
                const p = extrairPrecoRegex(txt);
                if (p) return p;
            }
        }
        if (!htmlBruto) return '';
        let htmlLimpo = htmlBruto;
        const pos = htmlBruto.search(/mais como este|opções semelhantes|produtos semelhantes|similar items/i);
        if (pos !== -1) htmlLimpo = htmlBruto.substring(0, pos);
        return extrairPrecoRegex(htmlLimpo);
    }

    function detectarVendidoAoVivo() {
        const raiz = selecionarRaizAnuncio(document);
        if (!raiz) return false;

        const h1s = raiz.querySelectorAll('h1');
        for (const h1 of h1s) {
            const t = (h1.textContent || '').trim().toLowerCase();
            if (t.includes('vendido') || t.includes('sold')) {
                return true;
            }
        }

        const spans = raiz.querySelectorAll('span[dir="auto"]');
        for (const span of spans) {
            const t = (span.textContent || '').trim().toLowerCase();
            if (t === 'vendido' || t === 'item vendido' || t === 'marcado como vendido') {
                return true;
            }
        }

        return false;
    }

    function imagemAoVivo() {
        const raiz = selecionarRaizAnuncio(document);
        for (const im of raiz.querySelectorAll('img')) {
            if (/^https?:/.test(im.src) && (im.naturalWidth || im.width) >= 200) return im.src;
        }
        return '';
    }

    // =====================================================================
    // CACHE DE IMAGENS
    // =====================================================================
    const PLACEHOLDER_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#3a3b3c"/><text x="20" y="26" font-size="18" text-anchor="middle">📷</text></svg>'
    );

    let cacheImg = null;
    const imgPendentes = {};
    const imgEmAndamento = new Map(); // chave -> Promise em voo
    const imgFalhou = new Map(); // chave -> { em, identidade }
    let timerGravarImg = null;
    let cacheMetaImg = null;
    let timerGravarMetaImg = null;

    function cacheImagens() {
        if (!cacheImg) cacheImg = GM_getValue(CHAVE_IMAGENS, {});
        return cacheImg;
    }

    // v0.57.30: meta local por miniatura — identidade da foto de
    // origem (caminho do arquivo no CDN, sem os parâmetros assinados
    // que giram) e última falha de busca. É o que permite atualizar
    // a miniatura só quando a foto do anúncio mudou de verdade, sem
    // rebaixar a mesma imagem a cada sincronização.
    function metaImagens() {
        if (!cacheMetaImg) cacheMetaImg = GM_getValue(CHAVE_MINIATURAS_META, {});
        return cacheMetaImg;
    }

    function gravarMetaImagens() {
        clearTimeout(timerGravarMetaImg);
        timerGravarMetaImg = setTimeout(() => {
            try { GM_setValue(CHAVE_MINIATURAS_META, metaImagens()); } catch (e) { /* acessório */ }
        }, 800);
    }

    function identidadeImagem(src) {
        if (!src) return '';
        try { return new URL(src).pathname; } catch (e) { return String(src).split('?')[0]; }
    }

    function chaveImg(url) {
        const id = extrairAdId(url);
        return id ? 'i' + id : null;
    }

    function urlImagemExpirada(u) {
        const m = /[?&]oe=([0-9A-Fa-f]+)/.exec(u || '');
        return m ? parseInt(m[1], 16) * 1000 < Date.now() : false;
    }

    function obterImagemExibicao(url, item) {
        // v0.57.29: miniatura limpa não renderiza nem pela URL do
        // Facebook gravada no anúncio (era isso que mantinha a foto
        // visível depois de limpar só o cache local).
        if (miniaturaEstaLimpa(url)) return '';
        const k = chaveImg(url);
        const cache = k ? cacheImagens()[k] : '';
        if (cache) return cache;
        const orig = item && item.imagem;
        if (orig && /^https?:/.test(orig) && !urlImagemExpirada(orig)) return orig;
        return '';
    }

    function htmlImagem(url, item, tam) {
        if (miniaturaEstaLimpa(url)) {
            return `<div style="width:${tam}px;height:${tam}px;border-radius:4px;background:#242526;flex-shrink:0;"></div>`;
        }
        const src = obterImagemExibicao(url, item) || PLACEHOLDER_IMG;
        return `<img class="fbmh-img" data-fbmh-url="${esc(url)}" src="${esc(src)}" style="width:${tam}px;height:${tam}px;object-fit:cover;border-radius:4px;background:#3a3b3c;flex-shrink:0;">`;
    }

    function ligarFallbackImagens(raiz) {
        raiz.querySelectorAll('img.fbmh-img').forEach(img => {
            img.addEventListener('error', () => {
                if (img.src !== PLACEHOLDER_IMG) img.src = PLACEHOLDER_IMG;
            });
        });
    }

    function atualizarImgsDaUrl(url, src) {
        if (miniaturaEstaLimpa(url)) return;
        const janela = document.getElementById('janela-flutuante-mp');
        if (!janela) return;
        janela.querySelectorAll('img.fbmh-img').forEach(img => {
            if (img.dataset.fbmhUrl === url) img.src = src;
        });
    }

    function podarCache(cache) {
        const chaves = Object.keys(cache);
        if (chaves.length <= MAX_IMAGENS_CACHE) return;
        const usados = new Set();
        [obterNotas(), obterOcultos()].forEach(d => Object.keys(d).forEach(u => {
            const k = chaveImg(u);
            if (k) usados.add(k);
        }));
        for (const k of chaves) {
            if (Object.keys(cache).length <= MAX_IMAGENS_CACHE) break;
            if (!usados.has(k)) delete cache[k];
        }
        for (const k of Object.keys(cache)) {
            if (Object.keys(cache).length <= MAX_IMAGENS_CACHE) break;
            delete cache[k];
        }
        // Meta órfã (sem cache) não serve pra nada: sai junto.
        const meta = metaImagens();
        Object.keys(meta).forEach(k => { if (!cache[k] && !meta[k].falhaBuscaEm) delete meta[k]; });
    }

    function gravarCacheImagens() {
        const disco = GM_getValue(CHAVE_IMAGENS, {});
        Object.assign(disco, imgPendentes);
        Object.keys(imgPendentes).forEach(k => delete imgPendentes[k]);
        podarCache(disco);
        GM_setValue(CHAVE_IMAGENS, disco);
        cacheImg = disco;
    }

    function salvarImagemCache(chave, dataUrl, srcUrl) {
        cacheImagens()[chave] = dataUrl;
        imgPendentes[chave] = dataUrl;
        if (srcUrl) {
            metaImagens()[chave] = { identidade: identidadeImagem(srcUrl), em: Date.now() };
            gravarMetaImagens();
        }
        clearTimeout(timerGravarImg);
        timerGravarImg = setTimeout(gravarCacheImagens, 800);
    }

    function baixarComoDataUrl(src, cb) {
        GM_xmlhttpRequest({
            method: 'GET',
            url: src,
            responseType: 'blob',
            timeout: 15000,
            onload: async (r) => {
                if (r.status !== 200 || !r.response) return cb(null);
                try {
                    const bmp = await createImageBitmap(r.response);
                    const lado = 120;
                    const canvas = document.createElement('canvas');
                    canvas.width = lado;
                    canvas.height = lado;
                    const s = Math.min(bmp.width, bmp.height);
                    canvas.getContext('2d').drawImage(bmp, (bmp.width - s) / 2, (bmp.height - s) / 2, s, s, 0, 0, lado, lado);
                    if (bmp.close) bmp.close();
                    cb(canvas.toDataURL('image/jpeg', 0.72));
                } catch (e) { cb(null); }
            },
            onerror: () => cb(null),
            ontimeout: () => cb(null)
        });
    }

    // v0.57.28/29: miniatura só de Interesse ativo. Vendido, excluído
    // e oculto não cacheiam; ao limpar, ficam marcados localmente
    // (CHAVE_MINIATURAS_LIMPAS) pra foto sumir do card e não voltar
    // nem pela URL do Facebook gravada no anúncio, nem em redesenho
    // ou sincronização. Se o anúncio voltar a Interesse ativo, a foto
    // volta sozinha. Nenhuma imagem é guardada em servidor/banco.
    function grupoMiniaturaLimpavel(url) {
        if (obterGelados()[url]) return 'gelados';
        const contatoMini = obterEmContato()[url];
        if (contatoMini && contatoMini.indisponivel) {
            const vendidoC = contatoMini.vendido === true || (contatoMini.historico && contatoMini.historico.some(h => h.includes('VENDIDO')));
            return vendidoC ? 'vendidos' : 'excluidos';
        }
        const ocultos = obterOcultos();
        if (ocultos[url]) return 'ocultos';
        const nota = obterNotas()[url];
        if (nota && nota.indisponivel) {
            const vendido = nota.vendido === true || (nota.historico && nota.historico.some(h => h.includes('VENDIDO')));
            return vendido ? 'vendidos' : 'excluidos';
        }
        return null;
    }

    function miniaturasLimpas() {
        return GM_getValue(CHAVE_MINIATURAS_LIMPAS, {});
    }

    function miniaturaEstaLimpa(url) {
        const k = chaveImg(url);
        if (!k || !miniaturasLimpas()[k]) return false;
        return !!grupoMiniaturaLimpavel(url);
    }

    // Marca um anúncio como miniatura limpa: some do card (nem cache,
    // nem URL) e o cache local é apagado. Não toca anúncio,
    // observação, estado nem histórico.
    function marcarMiniaturaLimpa(url) {
        const k = chaveImg(url);
        if (!k) return false;
        let mudou = false;
        const limpasFlag = miniaturasLimpas();
        if (!limpasFlag[k]) { limpasFlag[k] = true; GM_setValue(CHAVE_MINIATURAS_LIMPAS, limpasFlag); mudou = true; }
        const disco = GM_getValue(CHAVE_IMAGENS, {});
        if (disco[k]) { delete disco[k]; GM_setValue(CHAVE_IMAGENS, disco); cacheImg = disco; mudou = true; }
        if (cacheImagens()[k]) { delete cacheImagens()[k]; mudou = true; }
        if (imgPendentes[k]) { delete imgPendentes[k]; mudou = true; }
        if (metaImagens()[k]) { delete metaImagens()[k]; gravarMetaImagens(); }
        return mudou;
    }

    // opcoes.silencioso: sem notificação (manutenção automática da
    // sincronização resume tudo numa linha só, e só se mudou algo).
    // opcoes.renderizar === false: quem chama redesenha no fim.
    function limparMiniaturasEncerrados(opcoes = {}) {
        const alvos = new Map(); // chaveImg -> grupo
        const registrar = (url, grupo) => {
            const k = chaveImg(url);
            if (k && !alvos.has(k)) alvos.set(k, grupo);
        };
        // Ocultos: todos os grupos da aba (GERAL incluído).
        Object.keys(obterOcultos()).forEach(url => registrar(url, 'ocultos'));
        // Gelada: mesmo tratamento de oculto/vendido/excluído.
        Object.keys(obterGelados()).forEach(url => registrar(url, 'gelados'));
        Object.entries(obterNotas()).forEach(([url, nota]) => {
            const grupo = grupoMiniaturaLimpavel(url);
            if (grupo && grupo !== 'ocultos') registrar(url, grupo);
        });
        const contagem = { vendidos: 0, excluidos: 0, ocultos: 0, gelados: 0 };
        const disco = GM_getValue(CHAVE_IMAGENS, {});
        const limpasFlag = miniaturasLimpas();
        const meta = metaImagens();
        let novas = 0;
        let cacheLimpo = 0;
        let cacheExtra = 0; // já estava marcada, mas cache tinha voltado
        alvos.forEach((grupo, k) => {
            let tinhaCache = false;
            if (disco[k]) { delete disco[k]; tinhaCache = true; }
            if (cacheImagens()[k]) { delete cacheImagens()[k]; tinhaCache = true; }
            if (imgPendentes[k]) { delete imgPendentes[k]; tinhaCache = true; }
            if (meta[k]) delete meta[k];
            if (tinhaCache) cacheLimpo++;
            if (!limpasFlag[k]) {
                limpasFlag[k] = true;
                novas++;
                contagem[grupo]++;
            } else if (tinhaCache) {
                cacheExtra++;
            }
        });
        GM_setValue(CHAVE_IMAGENS, disco);
        GM_setValue(CHAVE_MINIATURAS_LIMPAS, limpasFlag);
        gravarMetaImagens();
        cacheImg = disco;
        if (!opcoes.silencioso) {
            notificar(novas
                ? `🧹 ${novas} miniatura(s) limpa(s) e fora dos cards: ${contagem.vendidos} vendido(s), ${contagem.excluidos} excluído(s), ${contagem.ocultos} oculto(s), ${contagem.gelados} gelado(s). Anúncios e observações ficaram.`
                : '🧹 Miniaturas de vendidos/excluídos/ocultos/gelados já estavam limpas — nenhuma foto desses grupos nos cards.', 'info', { chave: 'miniaturas' });
        }
        if (opcoes.renderizar !== false) renderizarConteudoJanela();
        return { limpas: novas, cacheLimpo, removidas: novas + cacheExtra, contagem };
    }

    // Garante a miniatura local de um Interesse ativo. Resolve com
    // 'adicionada' (não tinha), 'atualizada' (a foto do anúncio
    // mudou) ou null (já estava pronta, grupo limpo ou falhou).
    // Foto igual à já cacheada (mesma identidade no CDN) nunca
    // rebaixa — é o que deixa a manutenção da sincronização leve.
    function garantirImagemCache(url, srcUrl, opcoes = {}) {
        const k = chaveImg(url);
        if (!k || !srcUrl) return Promise.resolve(null);
        if (grupoMiniaturaLimpavel(url)) return Promise.resolve(null);
        if (!/^https?:/.test(srcUrl) || urlImagemExpirada(srcUrl)) return Promise.resolve(null);
        const identidade = identidadeImagem(srcUrl);
        const tinhaCache = !!cacheImagens()[k];
        const meta = metaImagens()[k];
        if (tinhaCache && meta && meta.identidade === identidade) return Promise.resolve(null);
        if (tinhaCache && (!meta || !meta.identidade)) {
            // Cache antigo, sem meta: ele nasceu da URL gravada na
            // nota. Se a foto de agora é a mesma da nota, vira a
            // referência sem rebaixar; se é outra foto, atualiza.
            if (!opcoes.identidadeAnterior || identidade === opcoes.identidadeAnterior) {
                metaImagens()[k] = { identidade, em: Date.now() };
                gravarMetaImagens();
                return Promise.resolve(null);
            }
        }
        if (imgEmAndamento.has(k)) return imgEmAndamento.get(k);
        const falha = imgFalhou.get(k);
        if (falha && falha.identidade === identidade && Date.now() - falha.em < 60000) {
            return Promise.resolve('falhou');
        }
        const promessa = new Promise((resolve) => {
            try { baixarComoDataUrl(srcUrl, (data) => {
                imgEmAndamento.delete(k);
                if (!data) { imgFalhou.set(k, { em: Date.now(), identidade }); resolve('falhou'); return; }
                if (grupoMiniaturaLimpavel(url)) { resolve(null); return; }
                salvarImagemCache(k, data, srcUrl);
                atualizarImgsDaUrl(url, data);
                resolve(tinhaCache ? 'atualizada' : 'adicionada');
            }); } catch (e) { imgEmAndamento.delete(k); resolve(null); }
        });
        imgEmAndamento.set(k, promessa);
        return promessa;
    }

    // Busca a foto atual de um anúncio salvo sem imagem (ou com URL
    // expirada): lê só o og:image da página do item, na sessão dele.
    // Não altera estado/preço/observação — imagem é o único alvo.
    // Resolve a URL da foto ou '' (indisponível, sem foto ou falha).
    function buscarImagemAnuncio(url) {
        return new Promise((resolve) => {
            try { GM_xmlhttpRequest({
                method: 'GET',
                url: url,
                timeout: 20000,
                headers: { 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' },
                onload: (response) => {
                    try {
                        const finalUrl = response.finalUrl || '';
                        if (response.status !== 200 ||
                            finalUrl.includes('unavailable_product=1') ||
                            (finalUrl && !finalUrl.includes('/marketplace/item/'))) {
                            resolve('');
                            return;
                        }
                        const html = response.responseText || '';
                        // Mesmo leitor da checagem de status (DOMParser),
                        // com variantes de meta e regex de reserva:
                        // salvo antigo não pode ficar sem foto por
                        // formato de tag.
                        let foto = '';
                        try {
                            const doc = new DOMParser().parseFromString(html, 'text/html');
                            const meta = doc.querySelector('meta[property="og:image"], meta[property="og:image:secure_url"], meta[name="twitter:image"]');
                            foto = meta ? (meta.content || '') : '';
                        } catch (e) { foto = ''; }
                        if (!foto) {
                            const m = html.match(/<meta[^>]+property=["']og:image(?::secure_url)?["'][^>]+content=["']([^"']+)["']/i) ||
                                      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image(?::secure_url)?["']/i);
                            foto = m ? m[1] : '';
                        }
                        resolve(foto.replace(/&amp;/g, '&').replace(/\\u0026/g, '&').replace(/\\\//g, '/'));
                    } catch (e) { resolve(''); }
                },
                onerror: () => resolve(''),
                ontimeout: () => resolve('')
            }); } catch (e) { resolve(''); }
        });
    }

    // Fontes frescas de imagem já na tela: cards da grade e anúncio
    // aberto. Sem requisição nenhuma — é o que o Facebook já entregou.
    function coletarImagensDaTela() {
        const fontes = new Map();
        try {
            document.querySelectorAll('a[href*="/marketplace/item/"]').forEach(link => {
                if (link.closest('#janela-flutuante-mp, #painel-compra-mp')) return;
                const url = cleanAdUrl(link.href);
                if (!url || fontes.has(url)) return;
                const img = link.querySelector('img');
                if (img && /^https?:/.test(img.src) && !urlImagemExpirada(img.src)) {
                    fontes.set(url, img.src);
                }
            });
            const urlAberto = extrairUrlAberto();
            if (urlAberto) {
                const viva = imagemAoVivo();
                if (viva && !urlImagemExpirada(viva)) fontes.set(urlAberto, viva);
            }
        } catch (e) { /* tela é fonte opcional */ }
        return fontes;
    }

    // =====================================================================
    // MANUTENÇÃO DE MINIATURAS NA SINCRONIZAÇÃO (v0.57.30)
    // Pedido do Pedro: a sincronização já deixa as imagens prontinhas.
    // - Oculto, vendido e excluído: cache apagado e foto fora do card,
    //   automático, sem ressuscitar em redesenho/sincronização.
    // - Interesse ativo: miniatura que falta é adicionada (URL gravada,
    //   card na tela ou og:image do anúncio, nessa ordem) e a que
    //   mudou de foto é atualizada; a que não mudou não rebaixa.
    // - Ritmo leve: downloads de imagem 2 por vez; busca de página de
    //   anúncio uma por vez, com pausa, teto por rodada e espera de
    //   30 min após falha — nada de rajada.
    // - Aviso só quando algo mudou de verdade, uma linha na barra.
    // - Nenhuma imagem vai pra servidor/banco: cache é local, no
    //   Tampermonkey; pro motor sobe só a URL da foto, como antes.
    // =====================================================================
    let manutencaoMiniaturasRodando = false;
    const MINIATURAS_BUSCA_TETO = 20;
    const MINIATURAS_BUSCA_ESPERA_FALHA_MS = 30 * 60 * 1000;
    const esperarMs = (ms) => new Promise(r => setTimeout(r, ms));

    async function manterMiniaturasNaSincronizacao(origem) {
        if (manutencaoMiniaturasRodando) return;
        manutencaoMiniaturasRodando = true;
        const cont = { adicionadas: 0, atualizadas: 0, limpas: 0, semImagem: 0, pendentes: 0 };
        let urlsImagemAlteradas = false;
        try {
            // 1) Encerrados/ocultos perdem miniatura automaticamente.
            cont.limpas = limparMiniaturasEncerrados({ silencioso: true, renderizar: false }).removidas;

            // 2) Interesse ativo: garante/atualiza; sem fonte, busca.
            const notas = obterNotas();
            const ocultos = obterOcultos();
            const fontesTela = coletarImagensDaTela();
            const limpasFlag = miniaturasLimpas();
            let flagMudou = false;
            const tarefasDownload = []; // { url, src }
            const tarefasBusca = []; // url
            const novasUrlsImagem = {}; // url -> src fresco pra gravar na nota

            Object.entries(notas).forEach(([url, nota]) => {
                if (statusCasaDe(nota) === 'gelada') return; // gelada perde miniatura
                if (!nota || nota.indisponivel || ocultos[url]) return;
                const k = chaveImg(url);
                if (!k) return;
                // Voltou a Interesse ativo: a marca de limpa sai e a
                // foto pode voltar (restaurado não fica sem imagem).
                if (limpasFlag[k]) { delete limpasFlag[k]; flagMudou = true; }
                const srcTela = fontesTela.get(url) || '';
                const srcGravada = (nota.imagem && /^https?:/.test(nota.imagem) && !urlImagemExpirada(nota.imagem))
                    ? nota.imagem : '';
                const src = srcTela || srcGravada;
                if (src) {
                    // URL gravada velha/expirada ou de outra foto:
                    // atualiza pra sincronização levar a foto certa
                    // pro Mini Helper. Mesma foto com parâmetro novo
                    // não mexe — senão o pacote mudava a cada rodada.
                    if (srcTela && (!srcGravada || identidadeImagem(srcTela) !== identidadeImagem(nota.imagem))) {
                        novasUrlsImagem[url] = srcTela;
                    }
                    tarefasDownload.push({ url, src, identidadeAnterior: identidadeImagem(nota.imagem || '') });
                } else {
                    // Sem imagem utilizável: busca no anúncio, com
                    // espera após falha pra não insistir à toa.
                    const meta = metaImagens()[k];
                    if (meta && meta.falhaBuscaEm &&
                        Date.now() - meta.falhaBuscaEm < MINIATURAS_BUSCA_ESPERA_FALHA_MS) return;
                    tarefasBusca.push(url);
                }
            });
            if (flagMudou) GM_setValue(CHAVE_MINIATURAS_LIMPAS, limpasFlag);

            // Downloads: 2 por vez, sem rajada.
            let indiceDownload = 0;
            const trabalhadorDownload = async () => {
                while (indiceDownload < tarefasDownload.length) {
                    const tarefa = tarefasDownload[indiceDownload++];
                    const resultado = await garantirImagemCache(tarefa.url, tarefa.src, { identidadeAnterior: tarefa.identidadeAnterior });
                    if (resultado === 'adicionada') cont.adicionadas++;
                    else if (resultado === 'atualizada') cont.atualizadas++;
                    else if (resultado === 'falhou' && !cacheImagens()[chaveImg(tarefa.url)]) {
                        // v0.57.31: URL gravada morta no CDN (salvo
                        // antigo) não é beco sem saída — entra na
                        // busca do og:image nesta mesma rodada,
                        // respeitando a espera após falha anterior.
                        const k = chaveImg(tarefa.url);
                        const meta = metaImagens()[k];
                        const esperando = meta && meta.falhaBuscaEm &&
                            Date.now() - meta.falhaBuscaEm < MINIATURAS_BUSCA_ESPERA_FALHA_MS;
                        if (!esperando && !tarefasBusca.includes(tarefa.url)) {
                            tarefasBusca.push(tarefa.url);
                        }
                    }
                }
            };
            await Promise.all([trabalhadorDownload(), trabalhadorDownload()]);

            // Buscas de página: uma por vez, pausa humana, teto.
            // O que passar do teto fica pra próxima rodada (a
            // sincronização seguinte retoma de onde parou, porque
            // quem já tentou e falhou está na espera de 30 min).
            cont.pendentes = Math.max(0, tarefasBusca.length - MINIATURAS_BUSCA_TETO);
            for (const url of tarefasBusca.slice(0, MINIATURAS_BUSCA_TETO)) {
                const k = chaveImg(url);
                const src = await buscarImagemAnuncio(url);
                if (src && !urlImagemExpirada(src) && !grupoMiniaturaLimpavel(url)) {
                    novasUrlsImagem[url] = src;
                    const notaBusca = obterNotas()[url];
                    const resultado = await garantirImagemCache(url, src,
                        { identidadeAnterior: identidadeImagem((notaBusca && notaBusca.imagem) || '') });
                    if (resultado === 'adicionada') cont.adicionadas++;
                    else if (resultado === 'atualizada') cont.atualizadas++;
                    else if (!cacheImagens()[k]) {
                        // Achou a foto mas o download falhou: não
                        // conta como adicionada; entra na espera e
                        // tenta de novo depois, sem travar os outros.
                        cont.semImagem++;
                        if (k) {
                            const meta = metaImagens()[k] || {};
                            meta.falhaBuscaEm = Date.now();
                            metaImagens()[k] = meta;
                            gravarMetaImagens();
                        }
                    }
                } else if (k) {
                    cont.semImagem++;
                    const meta = metaImagens()[k] || {};
                    meta.falhaBuscaEm = Date.now();
                    metaImagens()[k] = meta;
                    gravarMetaImagens();
                }
                await esperarMs(900 + Math.random() * 700);
            }

            // Grava as URLs frescas relendo as notas: observação e o
            // resto ficam exatamente como estão, só a imagem muda.
            const urlsParaGravar = Object.keys(novasUrlsImagem);
            if (urlsParaGravar.length) {
                const notasAtuais = obterNotas();
                let gravou = false;
                urlsParaGravar.forEach(url => {
                    const alvo = notasAtuais[url];
                    if (alvo && !alvo.indisponivel && alvo.imagem !== novasUrlsImagem[url]) {
                        alvo.imagem = novasUrlsImagem[url];
                        gravou = true;
                    }
                });
                if (gravou) GM_setValue(CHAVE_NOTAS, notasAtuais);
                if (gravou) urlsImagemAlteradas = true;
            }

            const totalMudancas = cont.adicionadas + cont.atualizadas + cont.limpas;
            if (totalMudancas > 0 || cont.semImagem > 0 || cont.pendentes > 0) {
                const partes = [];
                if (cont.adicionadas) partes.push(`${cont.adicionadas} adicionada(s)`);
                if (cont.atualizadas) partes.push(`${cont.atualizadas} atualizada(s)`);
                if (cont.limpas) partes.push(`${cont.limpas} limpa(s) de vendidos/excluídos/ocultos/gelados`);
                if (cont.semImagem) partes.push(`${cont.semImagem} sem imagem recuperável agora (tenta de novo depois)`);
                if (cont.pendentes) partes.push(`${cont.pendentes} na fila pra próxima rodada`);
                notificar(`🖼️ Miniaturas: ${partes.join(' · ')}.`,
                    cont.semImagem ? 'info' : 'sucesso', { chave: 'miniaturas' });
                try { renderizarConteudoJanela(); } catch (e) { /* painel fechado */ }
            }
            // URL de foto nova precisa subir pro motor (Mini Helper):
            // agenda a próxima sincronização; nela, nada muda de novo.
            if (urlsImagemAlteradas) {
                try { agendarSyncSalvos('miniaturas'); } catch (e) { /* sync é acessório */ }
            }
        } catch (e) { /* manutenção nunca quebra a sincronização */ }
        finally { manutencaoMiniaturasRodando = false; }
        return cont;
    }

    // =====================================================================
    // BANCO DE DADOS LOCAL
    // =====================================================================
    // =====================================================================
    // MOVER = TROCAR STATUS NA CASA (v0.57.41): 💬/🧊/↩️ não mudam o
    // anúncio de grupo de modelo nem de casa — só o status/statusEm do
    // registro em Interesse. Ocultar continua indo pra Ocultos (lista
    // separada); voltar de Ocultos entra com status interesse. Salvar
    // observação explícito (descongelar) = status interesse + título-
    // modelo. Anotação automática/change tardio em contato/gelada só
    // atualiza observação/campos e NUNCA troca o status (v0.57.33/38).
    // =====================================================================
    function mudarStatusCasa(url, novoStatus, dados, motivo, opcoes) {
        url = normalizarChaveAnuncio(url);
        dados = dados || {};
        opcoes = opcoes || {};
        const status = STATUS_CASA.includes(novoStatus) ? novoStatus : 'interesse';
        const notas = obterNotas(), ocultos = obterOcultos();
        const atual = notas[url] || ocultos[url] || {};
        const jaEstava = !!notas[url] && statusCasaDe(atual) === status;
        const comentario = preservarObservacao(
            (dados.comentario && String(dados.comentario).trim()) ? dados.comentario : dados.texto, url, dados);
        const historico = [...(dados.historico || atual.historico || [])];
        const agora = agoraLista();
        if (!opcoes.semHistorico && !jaEstava) {
            if (status === 'contato') historico.push(`[${dataFormatada()}] 💬 Status em contato (${motivo || dados.contatoMotivo || atual.contatoMotivo || 'esperando resposta'})`);
            else if (status === 'gelada') historico.push(`[${dataFormatada()}] 🧊 Status gelada (${motivo || dados.geladoMotivo || atual.geladoMotivo || 'não responde / denunciado'})`);
            else historico.push(`[${dataFormatada()}] ↩️ Status interesse (livre)`);
        }
        const registro = normalizarRegistroCasa({
            ...atual,
            titulo: dados.titulo || atual.titulo || 'Anúncio sem título',
            preco: formatarETratarPreco(dados.preco || atual.preco || ''),
            localizacao: dados.localizacao || atual.localizacao || '',
            imagem: dados.imagem || atual.imagem || '',
            texto: comentario,
            ...carimbosObs(dados, atual, comentario),
            query: preservarQuery(dados.query, url, atual),
            indisponivel: dados.indisponivel !== undefined ? dados.indisponivel : !!atual.indisponivel,
            vendido: dados.vendido !== undefined ? dados.vendido : !!atual.vendido,
            statusPreco: dados.statusPreco || atual.statusPreco || 'igual',
            historico,
            vendedor: dados.vendedor || atual.vendedor || null,
            tituloOriginal: dados.tituloOriginal || atual.tituloOriginal || '',
            modeloSalvo: dados.modeloSalvo || atual.modeloSalvo || '',
            geladoMotivo: status === 'gelada'
                ? (motivo || dados.geladoMotivo || atual.geladoMotivo || 'não responde / denunciado')
                : (atual.geladoMotivo || dados.geladoMotivo || ''),
            contatoMotivo: status === 'contato'
                ? (motivo || dados.contatoMotivo || atual.contatoMotivo || 'esperando resposta')
                : (atual.contatoMotivo || dados.contatoMotivo || ''),
            denunciadoEm: atual.denunciadoEm || dados.denunciadoEm || null,
            threadUrl: linkConversaDe(dados) || linkConversaDe(atual) || '',
            listaEm: jaEstava ? (atual.listaEm || agora) : agora
        }, status, jaEstava ? (statusEmDe(atual, status) || Date.parse(agora)) : Date.parse(agora));
        notas[url] = registro;
        GM_setValue(CHAVE_NOTAS, notas);
        if (ocultos[url]) { delete ocultos[url]; GM_setValue(CHAVE_OCULTOS, ocultos); }
        if (status === 'gelada') {
            marcarMiniaturaLimpa(url);
        } else {
            const k = chaveImg(url);
            if (k && miniaturasLimpas()[k] && !registro.indisponivel) {
                const limpasFlag = miniaturasLimpas();
                delete limpasFlag[k];
                GM_setValue(CHAVE_MINIATURAS_LIMPAS, limpasFlag);
            }
            if (!registro.indisponivel && registro.imagem) garantirImagemCache(url, registro.imagem);
        }
        if (!opcoes.semSincronizarBanco) sincronizarBanco();
        return registro;
    }
    // Fila de denúncia (filtro Gelada): só marca denunciadoEm, sem
    // denúncia automática — ele denuncia no Facebook e marca aqui.
    function marcarDenunciado(url, opcoes) {
        url = normalizarChaveAnuncio(url);
        const notas = obterNotas();
        const item = notas[url];
        if (!item) return null;
        if (denunciadoEmDe(item)) return item;
        item.denunciadoEm = agoraLista();
        item.historico = [...(item.historico || []), `[${dataFormatada()}] 🚩 Denunciado (marcado manualmente)`];
        notas[url] = normalizarRegistroCasa(item, statusCasaDe(item), statusEmDe(item));
        GM_setValue(CHAVE_NOTAS, notas);
        if (!(opcoes && opcoes.semSincronizarBanco)) sincronizarBanco();
        return notas[url];
    }
    const ROTULO_DESTINO_LOTE = {
        interesse: 'Interesse', contato: '💬 Em contato',
        gelada: '🧊 Gelada', ocultos: 'Ocultos'
    };
    function montarTextoConfirmacaoLote(urls, destino) {
        const notas = obterNotas(), ocultos = obterOcultos();
        const nomes = (urls || []).map(url => {
            const item = notas[url] || ocultos[url] || {};
            return `- ${item.titulo || 'Anúncio sem título'}`;
        });
        return `Mover ${nomes.length} selecionado(s) pra ${ROTULO_DESTINO_LOTE[destino] || destino}?\n\n${nomes.join('\n')}`;
    }
    // Aplicar lote (sem confirmação aqui — quem chama confirma antes
    // mostrando a lista de nomes): um sincronizarBanco só no fim.
    function aplicarLoteStatus(urls, destino) {
        const lista = [...new Set(urls || [])];
        let aplicados = 0;
        lista.forEach(url => {
            const notas = obterNotas(), ocultos = obterOcultos();
            const item = notas[url] || ocultos[url];
            if (!item) return;
            if (destino === 'ocultos') {
                salvarOculto(url, { ...item, comentario: obsDeItem(item) },
                    { descongelar: true, semSincronizarBanco: true });
            } else {
                mudarStatusCasa(url, destino, { ...item }, null, { semSincronizarBanco: true });
            }
            aplicados++;
        });
        if (aplicados) sincronizarBanco();
        return aplicados;
    }
    function confirmarEAplicarLote(urls, destino, confirmarFn) {
        const lista = [...new Set(urls || [])];
        if (!lista.length) return 0;
        const confirmar = confirmarFn || ((texto) => confirm(texto));
        if (!confirmar(montarTextoConfirmacaoLote(lista, destino))) return 0;
        return aplicarLoteStatus(lista, destino);
    }

    function salvarOculto(url, dados, opcoes) {
        url = normalizarChaveAnuncio(url);
        dados = dados || {};
        const notas = obterNotas(), ocultos = obterOcultos();
        const casaAtual = notas[url];
        // Automático nunca tira contato/gelada da casa (v0.57.33): só
        // Ocultar explícito (descongelar) move pra Ocultos.
        if (casaAtual && statusCasaDe(casaAtual) !== 'interesse' && !(opcoes && opcoes.descongelar)) {
            const textoNovo = (dados.comentario && String(dados.comentario).trim()) ? dados.comentario : dados.texto;
            if (textoNovo && String(textoNovo).trim()) {
                casaAtual.texto = textoNovo;
                casaAtual.comentario = textoNovo;
                Object.assign(casaAtual, carimbosObs(dados, casaAtual, textoNovo));
                notas[url] = normalizarRegistroCasa(casaAtual, statusCasaDe(casaAtual), statusEmDe(casaAtual));
                GM_setValue(CHAVE_NOTAS, notas);
            } else if (opcoes && opcoes.apagarObservacao) {
                casaAtual.texto = ''; casaAtual.comentario = '';
                casaAtual.observacaoApagadaEm = new Date().toISOString();
                notas[url] = normalizarRegistroCasa(casaAtual, statusCasaDe(casaAtual), statusEmDe(casaAtual));
                GM_setValue(CHAVE_NOTAS, notas);
            }
            if (ocultos[url]) { delete ocultos[url]; GM_setValue(CHAVE_OCULTOS, ocultos); }
            if (!(opcoes && opcoes.semSincronizarBanco)) sincronizarBanco();
            return;
        }
        const atual = ocultos[url] || casaAtual || {};
        const comentarioExistente = preservarObservacao(
            (dados.comentario && String(dados.comentario).trim()) ? dados.comentario : dados.texto, url, opcoes);
        const queryValida = preservarQuery(queryValidaDe(obterQueryAtualDaUrl()) || dados.query, url, atual);
        const historicoExistente = dados.historico || atual.historico || [];
        let tituloValido = dados.titulo;
        if (!tituloValido || tituloValido.trim() === '' || tituloValido === 'Anúncio Marketplace') {
            tituloValido = (atual.titulo && atual.titulo !== 'Anúncio Marketplace') ? atual.titulo : tituloValido;
        }
        const modeloSalvoOculto = dados.modeloSalvo || atual.modeloSalvo || '';
        if (modeloSalvoOculto && tituloValido && tituloValido.trim() !== modeloSalvoOculto) {
            tituloValido = modeloSalvoOculto;
        }
        ocultos[url] = {
            titulo: tituloValido && tituloValido.trim() !== '' ? tituloValido : 'Anúncio sem título',
            preco: formatarETratarPreco(dados.preco || atual.preco || ''),
            localizacao: dados.localizacao || atual.localizacao || '',
            imagem: dados.imagem || atual.imagem || '',
            comentario: comentarioExistente,
            ...carimbosObs(dados, atual, comentarioExistente),
            query: queryValida,
            indisponivel: dados.indisponivel !== undefined ? dados.indisponivel : !!atual.indisponivel,
            vendido: dados.vendido !== undefined ? dados.vendido : !!atual.vendido,
            statusPreco: dados.statusPreco || atual.statusPreco || 'igual',
            historico: historicoExistente,
            vendedor: dados.vendedor || atual.vendedor || null,
            tituloOriginal: dados.tituloOriginal || atual.tituloOriginal || '',
            modeloSalvo: modeloSalvoOculto,
            geladoMotivo: atual.geladoMotivo || dados.geladoMotivo || '',
            contatoMotivo: atual.contatoMotivo || dados.contatoMotivo || '',
            denunciadoEm: atual.denunciadoEm || dados.denunciadoEm || null,
            threadUrl: linkConversaDe(dados) || linkConversaDe(atual) || '',
            listaEm: (opcoes && opcoes.descongelar) || !ocultos[url] || !ocultos[url].listaEm ? agoraLista() : ocultos[url].listaEm
        };
        GM_setValue(CHAVE_OCULTOS, ocultos);
        if (notas[url]) { delete notas[url]; GM_setValue(CHAVE_NOTAS, notas); }
        marcarMiniaturaLimpa(url);
        if (!(opcoes && opcoes.semSincronizarBanco)) sincronizarBanco();
    }

    function removerOculto(url) {
        url = normalizarChaveAnuncio(url);
        const ocultos = obterOcultos();
        const itemOculto = ocultos[url];
        if (!itemOculto) return null;
        const agora = agoraLista();
        const notas = obterNotas();
        notas[url] = normalizarRegistroCasa({
            ...itemOculto,
            texto: preservarObservacao(itemOculto.comentario, url),
            preco: formatarETratarPreco(itemOculto.preco),
            query: preservarQuery(itemOculto.query, url, itemOculto),
            listaEm: agora
        }, 'interesse', Date.parse(agora));
        GM_setValue(CHAVE_NOTAS, notas);
        delete ocultos[url];
        GM_setValue(CHAVE_OCULTOS, ocultos);
        const kRestaurado = chaveImg(url);
        if (kRestaurado && miniaturasLimpas()[kRestaurado]) {
            const limpasFlag = miniaturasLimpas();
            delete limpasFlag[kRestaurado];
            GM_setValue(CHAVE_MINIATURAS_LIMPAS, limpasFlag);
        }
        if (!itemOculto.indisponivel && itemOculto.imagem) {
            garantirImagemCache(url, itemOculto.imagem);
        }
        sincronizarBanco();
        return notas[url];
    }

    function excluirDeTodasListas(url) {
        const id = extrairAdId(url);
        [CHAVE_NOTAS, CHAVE_OCULTOS, CHAVE_EM_CONTATO, CHAVE_GELADOS].forEach(chave => {
            const dict = GM_getValue(chave, {}) || {};
            let mudou = false;
            Object.keys(dict).forEach(u => {
                if (u === url || (id && extrairAdId(u) === id)) { delete dict[u]; mudou = true; }
            });
            if (mudou) GM_setValue(chave, dict);
        });
        marcarMiniaturaLimpa(url);
    }
    function excluirOcultoPermanentemente(url) { excluirDeTodasListas(url); sincronizarBanco(); }
    function excluirNotaPermanentemente(url) { excluirDeTodasListas(url); sincronizarBanco(); }
    function excluirGeladoPermanentemente(url) { excluirDeTodasListas(url); sincronizarBanco(); }
    function excluirEmContatoPermanentemente(url) { excluirDeTodasListas(url); sincronizarBanco(); }

    // Nomes antigos mantidos (grade/listas/Item Aberto chamam assim):
    // agora só trocam o status dentro da casa.
    function gelarAnuncio(url, dados, motivo) {
        return mudarStatusCasa(url, 'gelada', dados, motivo);
    }
    function moverParaEmContato(url, dados, motivo) {
        return mudarStatusCasa(url, 'contato', dados, motivo);
    }
    function descongelarAnuncio(url, destino) {
        url = normalizarChaveAnuncio(url);
        const item = obterNotas()[url];
        if (!item || statusCasaDe(item) !== 'gelada') return null;
        if (destino === 'ocultos') {
            salvarOculto(url, { ...item, comentario: obsDeItem(item) }, { descongelar: true });
            return item;
        }
        return mudarStatusCasa(url, destino === 'contato' ? 'contato' : 'interesse', { ...item });
    }
    function sairEmContato(url, destino) {
        url = normalizarChaveAnuncio(url);
        const item = obterNotas()[url];
        if (!item || statusCasaDe(item) !== 'contato') return null;
        if (destino === 'ocultos') {
            salvarOculto(url, { ...item, comentario: obsDeItem(item) }, { descongelar: true });
            return item;
        }
        return mudarStatusCasa(url, destino === 'gelada' ? 'gelada' : 'interesse', { ...item });
    }

    // v0.57.10: veredito atual do painel de avaliação (item aberto).
    let AVALIACAO_ATUAL = { url: '', texto: '' };

    function salvarNota(url, texto, dados, opcoes) {
        url = normalizarChaveAnuncio(url);
        dados = dados || {};
        texto = texto || '';
        const notas = obterNotas();
        const ocultos = obterOcultos();
        const casaAtual = notas[url];
        // Contato/gelada + salvamento automático: preserva status,
        // atualiza observação (vazia nunca apaga) e campos de refresh.
        if (casaAtual && statusCasaDe(casaAtual) !== 'interesse' && !(opcoes && opcoes.descongelar)) {
            const atualizado = { ...casaAtual };
            if (texto && texto.trim()) {
                atualizado.texto = texto;
                atualizado.comentario = texto;
                Object.assign(atualizado, carimbosObs(dados, casaAtual, texto));
            } else if (opcoes && opcoes.apagarObservacao) {
                atualizado.texto = ''; atualizado.comentario = '';
                atualizado.observacaoApagadaEm = new Date().toISOString();
            }
            if (dados.titulo && dados.titulo.trim() && dados.titulo !== 'Anúncio Marketplace' &&
                !(atualizado.modeloSalvo && dados.titulo.trim() !== atualizado.modeloSalvo)) {
                atualizado.titulo = dados.titulo;
            }
            if (dados.preco) atualizado.preco = formatarETratarPreco(dados.preco);
            if (dados.localizacao) atualizado.localizacao = dados.localizacao;
            if (dados.imagem) atualizado.imagem = dados.imagem;
            if (dados.vendedor) atualizado.vendedor = dados.vendedor;
            if (dados.indisponivel !== undefined) atualizado.indisponivel = dados.indisponivel;
            if (dados.vendido !== undefined) atualizado.vendido = dados.vendido;
            if (dados.statusPreco) atualizado.statusPreco = dados.statusPreco;
            if (dados.historico && dados.historico.length >= (atualizado.historico || []).length) {
                atualizado.historico = dados.historico;
            }
            atualizado.query = preservarQuery(dados.query, url, casaAtual);
            notas[url] = normalizarRegistroCasa(atualizado, statusCasaDe(casaAtual), statusEmDe(casaAtual));
            GM_setValue(CHAVE_NOTAS, notas);
            if (ocultos[url]) { delete ocultos[url]; GM_setValue(CHAVE_OCULTOS, ocultos); }
            sincronizarBanco();
            return notas[url];
        }
        if (!texto.trim() && !(opcoes && opcoes.apagarObservacao)) {
            const existenteObs = observacaoExistente(url).texto;
            if (existenteObs) texto = existenteObs;
            else if (AVALIACAO_ATUAL.url === url && AVALIACAO_ATUAL.texto) texto = AVALIACAO_ATUAL.texto;
            else if (!(opcoes && opcoes.descongelar)) return;
        }
        const precoTratado = formatarETratarPreco(dados.preco || (notas[url] ? notas[url].preco : ''));
        if (!texto.trim() && opcoes && opcoes.apagarObservacao) {
            const agoraApagada = new Date().toISOString();
            if (ocultos[url]) {
                ocultos[url].comentario = '';
                ocultos[url].observacaoApagadaEm = agoraApagada;
                GM_setValue(CHAVE_OCULTOS, ocultos);
            }
            if (notas[url]) {
                notas[url].texto = ''; notas[url].comentario = '';
                notas[url].observacaoApagadaEm = agoraApagada;
                GM_setValue(CHAVE_NOTAS, notas);
            }
            sincronizarBanco();
            return;
        }
        // Anotação automática em oculto só atualiza o comentário e
        // continua oculto; explícito (descongelar) entra na casa.
        if (ocultos[url] && !(opcoes && opcoes.descongelar)) {
            ocultos[url].comentario = texto;
            Object.assign(ocultos[url], carimbosObs(dados, ocultos[url], texto));
            GM_setValue(CHAVE_OCULTOS, ocultos);
            sincronizarBanco();
            return;
        }
        let tituloValido = dados.titulo;
        if (!tituloValido || tituloValido.trim() === '' || tituloValido === 'Anúncio Marketplace') {
            if (notas[url] && notas[url].titulo && notas[url].titulo !== 'Anúncio Marketplace') {
                tituloValido = notas[url].titulo;
            } else if (ocultos[url] && ocultos[url].titulo && ocultos[url].titulo !== 'Anúncio Marketplace') {
                tituloValido = ocultos[url].titulo;
            }
        }
        let tituloOriginal = dados.tituloOriginal || (notas[url] && notas[url].tituloOriginal) ||
            (ocultos[url] && ocultos[url].tituloOriginal) || '';
        let modeloSalvo = dados.modeloSalvo || (notas[url] && notas[url].modeloSalvo) ||
            (ocultos[url] && ocultos[url].modeloSalvo) || '';
        const modeloTitulo = dados.tituloDoModelo ? String(dados.tituloDoModelo).trim() : '';
        if (!modeloTitulo && modeloSalvo && tituloValido && tituloValido.trim() !== modeloSalvo) {
            if (!tituloOriginal) tituloOriginal = tituloValido.trim();
            tituloValido = modeloSalvo;
        }
        if (modeloTitulo) {
            if (!tituloOriginal && tituloValido && tituloValido.trim() !== modeloTitulo) {
                tituloOriginal = tituloValido.trim();
            }
            tituloValido = modeloTitulo;
            modeloSalvo = modeloTitulo;
        }
        const queryOrigem = preservarQuery(queryValidaDe(obterQueryAtualDaUrl()) || dados.query,
            url, notas[url] || ocultos[url]);
        const historicoExistente = dados.historico || (notas[url] && notas[url].historico) ||
            (ocultos[url] && ocultos[url].historico) || [];
        if (historicoExistente.length === 0 && precoTratado) {
            historicoExistente.push(`[${dataFormatada()}] Registrado por ${precoTratado}`);
        }
        if (modeloTitulo && tituloOriginal &&
            !historicoExistente.some(h => String(h).includes('Título original do anúncio:'))) {
            historicoExistente.push(`[${dataFormatada()}] Título original do anúncio: ${tituloOriginal}`);
        }
        const explicito = !!(opcoes && opcoes.descongelar);
        const agora = agoraLista();
        const atualCasa = notas[url] || ocultos[url] || {};
        notas[url] = normalizarRegistroCasa({
            ...atualCasa,
            texto: texto,
            ...carimbosObs(dados, notas[url] || ocultos[url], texto),
            titulo: tituloValido && tituloValido.trim() !== '' ? tituloValido : 'Anúncio sem título',
            preco: precoTratado,
            localizacao: dados.localizacao || atualCasa.localizacao || '',
            imagem: dados.imagem || atualCasa.imagem || '',
            query: queryOrigem,
            indisponivel: dados.indisponivel !== undefined ? dados.indisponivel : !!atualCasa.indisponivel,
            vendido: dados.vendido !== undefined ? dados.vendido : !!atualCasa.vendido,
            statusPreco: dados.statusPreco || atualCasa.statusPreco || 'igual',
            historico: historicoExistente,
            vendedor: dados.vendedor || atualCasa.vendedor || null,
            tituloOriginal: tituloOriginal || '',
            modeloSalvo: modeloSalvo || '',
            denunciadoEm: atualCasa.denunciadoEm || dados.denunciadoEm || null,
            threadUrl: linkConversaDe(dados) || linkConversaDe(atualCasa) || '',
            listaEm: explicito || !notas[url] || !notas[url].listaEm ? agora : notas[url].listaEm
        }, 'interesse', explicito || !casaAtual ? Date.parse(agora) : (statusEmDe(casaAtual) || Date.parse(agora)));
        GM_setValue(CHAVE_NOTAS, notas);
        const ocultosNota = obterOcultos();
        if (ocultosNota[url]) { delete ocultosNota[url]; GM_setValue(CHAVE_OCULTOS, ocultosNota); }
        garantirImagemCache(url, dados.imagem);
        sincronizarBanco();
        return notas[url];
    }

    const timersNota = {};
    function salvarNotaDebounced(url, getTexto, getDados, ms = 350, opcoes) {
        clearTimeout(timersNota[url]);
        timersNota[url] = setTimeout(() => {
            salvarNota(url, getTexto(), getDados(), opcoes);
            processarAnuncios();
        }, ms);
    }


    // =====================================================================
    // BANCO UNIFICADO (v0.54.0) — uma fonte só: salvos + descartados + coletados
    // Registro por URL limpa: id, titulo, preco, cidade, marca, modelo, status
    // (ativo|vendido|pendente|reservado|excluido), origens[], observacao, query,
    // primeiraVezVisto, ultimaVezVisto, vendidoEm, historico, vendedor, imagem.
    // As listas Interesse/Ocultos continuam nas chaves antigas (nada se perde) e
    // são sincronizadas pra cá; item coletado que já era salvo/descartado só
    // atualiza status/data no mesmo registro, sem duplicar.
    // =====================================================================
    const MARCAS_COLETA = [
        [/iphone|apple/i, 'Apple'], [/samsung|galaxy/i, 'Samsung'],
        [/xiaomi|redmi|redimi|poco|poxo/i, 'Xiaomi'], [/motorola|moto\s?[a-z]/i, 'Motorola'],
        [/\brealme\b/i, 'Realme'], [/infinix/i, 'Infinix'], [/tecno/i, 'Tecno'],
        [/honor/i, 'Honor'], [/huawei/i, 'Huawei'], [/\blg\b/i, 'LG'],
        [/asus|zenfone|rog/i, 'Asus'], [/nokia/i, 'Nokia'], [/\bpositivo\b/i, 'Positivo'],
        [/multilaser/i, 'Multilaser'], [/\btcl\b/i, 'TCL'], [/oppo/i, 'Oppo'],
        [/\bvivo\b/i, 'Vivo'], [/oneplus/i, 'OnePlus'], [/google|pixel/i, 'Google']
    ];
    // v0.54.2: classificador por padrões (antes recortava o título e cada
    // título bagunçado virava um "modelo" — a contagem não somava).
    // Lê título + descrição e devolve marca + modelo canônico + categoria.
    // Sem modelo reconhecível: "não identificado", nunca título cru.
    function normalizarClassificacao(txt) {
        return ' ' + String(txt || '').toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9+]+/g, ' ').replace(/\s+/g, ' ') + ' ';
    }
    // v0.57.0: categorias ampliadas a partir do resgate dos não identificados
    // (20/12): dos 328 sem modelo, 87 eram não-celular — console, áudio/JBL,
    // componente de PC, eletrodoméstico, ferramenta, ar-condicionado...
    const NAO_CELULAR = [
        [/\b(notebook|laptop|netbook|chromebook|macbook)\b/, 'notebook'],
        [/\b(telescopio|binoculo)\b/, 'telescópio'],
        [/\b(bike|bicicleta)\b/, 'bike'],
        [/\b(fone|earbuds|airpods|headphone|headset)\b/, 'fone'],
        [/\b(capa|capinha|pelicula|carregador|cabo|fonte)\b.*\b(iphone|samsung|galaxy|xiaomi|redmi|moto)\b/, 'acessório'],
        [/\b(smartwatch|relogio|watch series|galaxy watch|mi band)\b/, 'relógio'],
        [/\b(tablet|ipad)\b/, 'tablet'],
        [/\b(ps[345]|playstation|xbox|nintendo|console|video ?game)\b/, 'console'],
        [/\b(jbl|caixa de som|soundbar|home theater|amplificador|subwoofer)\b/, 'áudio'],
        [/\b(placa de video|placa mae|processador|memoria ram|ssd|hd externo|gabinete|water cooler)\b/, 'componente PC'],
        [/\b(ar condicionado|split \d|geladeira|fogao|maquina de lavar|micro ?ondas|air ?fryer|freezer|ventilador)\b/, 'eletrodoméstico'],
        [/\b(furadeira|parafusadeira|serra|esmerilhadeira|compressor|solda)\b/, 'ferramenta'],
        [/\b(tv|televisao|monitor)\b/, 'tv'],
        [/\b(camera fotografica|gopro|drone)\b/, 'câmera'],
        [/\b(sofa|guarda roupa|colchao|cama|mesa|armario)\b/, 'móvel'],
        [/\b(carro|moto \d{3}|palio|gol|uno|celta|onix|hb20)\b.*\b(19|20)\d{2}\b/, 'carro']
    ];
    // Na descrição só termos fortes (descrição de celular cita carregador,
    // capinha e fone de brinde — isso não torna o anúncio não-celular).
    const NAO_CELULAR_DESC = [
        [/\b(notebook|laptop|netbook|chromebook|macbook)\b/, 'notebook'],
        [/\b(ps[345]|playstation|xbox|nintendo|console|video ?game)\b/, 'console'],
        [/\b(jbl|caixa de som|soundbar|home theater|amplificador|subwoofer)\b/, 'áudio'],
        [/\b(placa de video|placa mae|processador|memoria ram|ssd|hd externo|gabinete|water cooler)\b/, 'componente PC'],
        [/\b(ar condicionado|geladeira|fogao|maquina de lavar|micro ?ondas|air ?fryer|freezer)\b/, 'eletrodoméstico'],
        [/\b(furadeira|parafusadeira|esmerilhadeira|compressor)\b/, 'ferramenta'],
        [/\b(smart tv|televisao|monitor gamer|monitor \d{2})\b/, 'tv'],
        [/\b(tablet|ipad)\b/, 'tablet'],
        [/\b(telescopio|binoculo)\b/, 'telescópio']
    ];
    function classificarMarcaModelo(titulo, descricao) {
        const t = normalizarClassificacao(titulo);
        const td = t + normalizarClassificacao(descricao);
        let marca = 'Outra';
        for (const [re, nome] of MARCAS_COLETA) { if (re.test(titulo || '')) { marca = nome; break; } }
        const cap = (s) => s ? s[0].toUpperCase() + s.slice(1) : s;
        const suf = (v) => v ? ' ' + v.split(' ').map(w => w === '5g' ? '5G' : cap(w)).join(' ') : '';
        let m;
        // --- Apple ---
        if ((m = td.match(/\biphone\s?(1[0-7]|[6-9])\s?(pro max|pro|plus|mini|s)?\b/))) {
            const v = m[2] === 's' ? 's' : suf(m[2]);
            return { marca: 'Apple', modelo: `iPhone ${m[1]}${v}`, categoria: 'celular' };
        }
        // "17 pro max" solto, sem escrever iPhone (visto no resgate de 20/12).
        if ((m = td.match(/\b(1[2-7])\s(pro max)\b/))) {
            return { marca: 'Apple', modelo: `iPhone ${m[1]} Pro Max`, categoria: 'celular' };
        }
        if ((m = td.match(/\biphone\s?(xr|xs max|xs|x)\b/)) || (m = td.match(/\b(xr|xs max)\s?\d{2,3}\s?gb\b/))) {
            return { marca: 'Apple', modelo: 'iPhone ' + m[1].toUpperCase(), categoria: 'celular' };
        }
        if (/\biphone\s?se\b/.test(td)) return { marca: 'Apple', modelo: 'iPhone SE', categoria: 'celular' };
        // --- Samsung ---
        if ((m = td.match(/\b(?:galaxy\s?)?z\s?(fold|flip)\s?(\d)?\b/))) {
            return { marca: 'Samsung', modelo: `Galaxy Z ${cap(m[1])}${m[2] ? ' ' + m[2] : ''}`, categoria: 'celular' };
        }
        if ((m = td.match(/\b(?:galaxy\s?)?note\s?(\d{1,2})\s?(ultra|plus|lite)?\b/)) && (marca === 'Samsung' || /galaxy|samsung/.test(td))) {
            return { marca: 'Samsung', modelo: `Galaxy Note ${m[1]}${suf(m[2])}`, categoria: 'celular' };
        }
        if ((m = td.match(/\b(?:galaxy\s?)?([asmj])\s?(\d{1,2})\s?(fe|ultra|plus|lite|5g|s|e)?\b/)) &&
            (marca === 'Samsung' || /galaxy|samsung/.test(td) || /^[asmj]\d/.test(t.trim()) ||
             /\bcelular\s[asmj]\d/.test(td))) {
            const v = m[3] === '5g' ? ' 5G' : (m[3] && m[3].length > 1 ? suf(m[3]) : (m[3] || ''));
            return { marca: 'Samsung', modelo: `Galaxy ${m[1].toUpperCase()}${m[2]}${v}`, categoria: 'celular' };
        }
        // --- Xiaomi / Redmi / Poco ---
        if ((m = td.match(/\b(?:redmi|redimi)\s?note\s?(\d{1,2})\s?(pro plus|pro|s|plus|5g)?\b/))) {
            const v = m[2] === 's' ? 's' : suf(m[2]);
            return { marca: 'Xiaomi', modelo: `Redmi Note ${m[1]}${v}`, categoria: 'celular' };
        }
        if ((m = td.match(/\b(?:poco|poxo)\s?([xfmc])\s?(\d{1,2})\s?(pro max|pro|gt|nfc)?\b/))) {
            return { marca: 'Xiaomi', modelo: `Poco ${m[1].toUpperCase()}${m[2]}${suf(m[3])}`, categoria: 'celular' };
        }
        if ((m = td.match(/\b(?:redmi|redimi)\s?(\d{1,2})\s?([ac])?\b/))) {
            return { marca: 'Xiaomi', modelo: `Redmi ${m[1]}${m[2] ? m[2].toUpperCase() : ''}`, categoria: 'celular' };
        }
        // "Redmi c15" (letra antes do número) = Redmi 15C.
        if ((m = td.match(/\b(?:redmi|redimi)\s?([ac])\s?(\d{1,2})\b/))) {
            return { marca: 'Xiaomi', modelo: `Redmi ${m[2]}${m[1].toUpperCase()}`, categoria: 'celular' };
        }
        if ((m = td.match(/\bmi\s?(1[0-4]|[89])\s?(pro|ultra|lite)?\b/)) && marca === 'Xiaomi') {
            return { marca: 'Xiaomi', modelo: `Mi ${m[1]}${suf(m[2])}`, categoria: 'celular' };
        }
        // --- Motorola ---
        if ((m = td.match(/\bmoto\s?(g|e|edge)\s?(\d{1,2})\s?(power|play|plus|pro|fusion|neo|5g|s)?\b/))) {
            const fam = m[1] === 'edge' ? 'Edge' : m[1].toUpperCase();
            return { marca: 'Motorola', modelo: `Moto ${fam}${m[1] === 'edge' ? ' ' : ''}${m[2]}${suf(m[3])}`, categoria: 'celular' };
        }
        if ((m = td.match(/\bmoto\s?one\s?(fusion|macro|vision|action|zoom|hyper)?\b/))) {
            return { marca: 'Motorola', modelo: `Moto One${suf(m[1])}`, categoria: 'celular' };
        }
        if (/\b(edge|razr|signature)\b/.test(td) && marca === 'Motorola') {
            const fam = td.match(/\b(edge|razr|signature)\s?(\d{1,2})?\s?(fusion|neo|pro|plus)?\b/);
            if (fam) return { marca: 'Motorola', modelo: `${cap(fam[1])}${fam[2] ? ' ' + fam[2] : ''}${suf(fam[3])}`, categoria: 'celular' };
        }
        // "G04S" / "celular g24" solto, sem escrever Moto.
        if ((m = td.match(/\bg\s?(\d{2})\s?(power|play|plus|s)?\b/)) &&
            (/^g\d/.test(t.trim()) || /\bcelular\s+g\d/.test(td))) {
            const v = m[2] === 's' ? 's' : suf(m[2]);
            return { marca: 'Motorola', modelo: `Moto G${m[1]}${v}`, categoria: 'celular' };
        }
        // --- Outras marcas ---
        if ((m = td.match(/\brealme\s?(c|narzo|gt)?\s?(\d{1,2})\s?(pro|plus|s)?\b/)) && m[2]) {
            return { marca: 'Realme', modelo: `Realme ${m[1] ? cap(m[1]) + ' ' : ''}${m[2]}${suf(m[3])}`, categoria: 'celular' };
        }
        if ((m = td.match(/\binfinix\s?(hot|note|smart|zero)?\s?(\d{1,2})\s?(pro|play|i|s)?\b/)) && m[2]) {
            return { marca: 'Infinix', modelo: `Infinix ${m[1] ? cap(m[1]) + ' ' : ''}${m[2]}${suf(m[3])}`, categoria: 'celular' };
        }
        if ((m = td.match(/\btecno\s?(spark|camon|pova|pop)?\s?(\d{1,2})\s?(pro|go)?\b/)) && m[2]) {
            return { marca: 'Tecno', modelo: `Tecno ${m[1] ? cap(m[1]) + ' ' : ''}${m[2]}${suf(m[3])}`, categoria: 'celular' };
        }
        if ((m = td.match(/\bhonor\s?(x|magic)?\s?(\d{1,2})\s?(pro|lite|a|b)?\b/)) && m[2]) {
            return { marca: 'Honor', modelo: `Honor ${m[1] ? cap(m[1]) + ' ' : ''}${m[2]}${suf(m[3])}`, categoria: 'celular' };
        }
        if ((m = td.match(/\blg\s?k\s?(\d{1,2})\s?(s|plus)?\b/))) {
            return { marca: 'LG', modelo: `LG K${m[1]}${suf(m[2])}`, categoria: 'celular' };
        }
        if ((m = td.match(/\bzenfone\s?(\d{1,2})\b/))) return { marca: 'Asus', modelo: `Zenfone ${m[1]}`, categoria: 'celular' };
        if ((m = td.match(/\brog\s?phone\s?(\d)?\b/))) return { marca: 'Asus', modelo: `ROG Phone${m[1] ? ' ' + m[1] : ''}`, categoria: 'celular' };
        if ((m = td.match(/\bnokia\s?([gxc])\s?(\d{1,2})\b/))) {
            return { marca: 'Nokia', modelo: `Nokia ${m[1].toUpperCase()}${m[2]}`, categoria: 'celular' };
        }
        if ((m = td.match(/\bpixel\s?(\d)\s?(pro xl|pro|a)?\b/))) {
            return { marca: 'Google', modelo: `Pixel ${m[1]}${suf(m[2])}`, categoria: 'celular' };
        }
        if ((m = td.match(/\boneplus\s?(nord)?\s?(\d{1,2})?\b/)) && (m[1] || m[2])) {
            return { marca: 'OnePlus', modelo: `OnePlus${m[1] ? ' Nord' : ''}${m[2] ? ' ' + m[2] : ''}`, categoria: 'celular' };
        }
        if ((m = td.match(/\boppo\s?(a|reno|find)?\s?(\d{1,2})\b/)) && m[2]) {
            return { marca: 'Oppo', modelo: `Oppo ${m[1] ? cap(m[1]) + ' ' : ''}${m[2]}`, categoria: 'celular' };
        }
        if ((m = td.match(/\bvivo\s?([yv])\s?(\d{1,2})\b/))) {
            return { marca: 'Vivo', modelo: `Vivo ${m[1].toUpperCase()}${m[2]}`, categoria: 'celular' };
        }
        if ((m = td.match(/\btcl\s?(\d{2})\b/))) return { marca: 'TCL', modelo: `TCL ${m[1]}`, categoria: 'celular' };
        if (marca === 'Positivo' && /\bcelular|smartphone\b/.test(td)) {
            return { marca, modelo: 'não identificado', categoria: 'celular' };
        }
        // --- Não-celular ---
        for (const [re, tipo] of NAO_CELULAR) {
            if (re.test(t)) return { marca: 'Não-celular', modelo: `não-celular (${tipo})`, categoria: 'nao-celular' };
        }
        // Título genérico ("celular", "vendo") + descrição de console/JBL/PC:
        // só chega aqui se nenhum modelo de celular foi achado em título+descrição.
        for (const [re, tipo] of NAO_CELULAR_DESC) {
            if (re.test(td)) return { marca: 'Não-celular', modelo: `não-celular (${tipo})`, categoria: 'nao-celular' };
        }
        return { marca, modelo: 'não identificado', categoria: marca === 'Outra' ? 'indefinido' : 'celular' };
    }
    // ---- Título/cidade do card (v0.56.0) ----
    // Bug do "Sem título": em parte dos cards o innerText vem colado numa
    // linha só ("Vendido · R$100Smartphone Motorola laranjaFortaleza, CE") ou
    // o título tem vírgula ("Moto g 47, retirada de peças"). A leitura antiga
    // pegava qualquer linha com vírgula como cidade e excluía linha com
    // vírgula do título — resultado: título "Sem título" e o texto real
    // guardado no campo cidade (348/1.517 sem modelo na coleta de 20/12).
    // Agora: cidade só aceita padrão "Cidade, UF" (ou cidade conhecida);
    // título pode ter vírgula; e há fallback que descola selo/preço/título/
    // cidade do texto completo do card.
    const UFS_BR = 'AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO';
    const CIDADES_CONHECIDAS = ['Fortaleza', 'Caucaia', 'Maracanaú', 'Eusébio', 'Pacatuba',
        'Maranguape', 'Horizonte', 'Itaitinga', 'Pacajus', 'Aquiraz', 'Guaiúba', 'Chorozinho',
        'São Gonçalo do Amarante', 'Paracuru', 'Cascavel', 'Beberibe', 'Pindoretama', 'Eusébio'];
    const RE_CIDADE_UF = new RegExp(`^([A-ZÀ-Ú][A-Za-zÀ-ú'’.-]*(?: [A-ZÀ-Úa-zà-ú][A-Za-zÀ-ú'’.-]*)*),\\s*(${UFS_BR})$`);
    function cidadePareceValida(txt) {
        const t = String(txt || '').trim();
        if (!t || t.length > 45 || /\d/.test(t) || /R\$/.test(t)) return false;
        if (/^(vendido|pendente|reservado|grátis|gratuito)$/i.test(t)) return false;
        if (RE_CIDADE_UF.test(t)) return true;
        if (CIDADES_CONHECIDAS.some(c => c.toLowerCase() === t.toLowerCase())) return true;
        // Nome curto de cidade sem UF (listas antigas): poucas palavras, sem verbo de anúncio.
        return /^[A-ZÀ-Ú][a-zà-ú'’.-]+(?: [A-ZÀ-Úa-zà-ú][a-zà-ú'’.-]+){0,3}$/.test(t) &&
            !/\b(vendo|vende|troco|celular|iphone|samsung|motorola|moto|redmi|poco|galaxy|retirada|peças|defeito|novo|usado)\b/i.test(t);
    }
    // Descola título e cidade de um texto único (card colado ou campo cidade
    // contaminado de registros antigos). Exemplos reais da coleta de 20/12:
    // "Vendido · R$100Smartphone Motorola laranjaFortaleza, CE"
    //   -> título "Smartphone Motorola laranja", cidade "Fortaleza, CE"
    // "GratuitoMoto G 35 256 gb PROMOÇÃOFortaleza, CE"
    //   -> título "Moto G 35 256 gb PROMOÇÃO", cidade "Fortaleza, CE"
    // "Motorola E22 travado na logo marca, valor a negociar"
    //   -> título inteiro, cidade "" (não é cidade)
    function extrairTituloCidadeDeTexto(texto) {
        let t = String(texto || '').replace(/\s+/g, ' ').trim();
        if (!t) return { titulo: '', cidade: '' };
        // Remove selo e preços colados ou soltos, em qualquer posição inicial.
        t = t.replace(/^(vendido|pendente|reservado)\b[\s·|-]*/i, '');
        t = t.replace(/R\$\s*[\d.]+(?:,\d{2})?/g, ' ');
        t = t.replace(/^gratuito(?=[A-ZÀ-Ú])/i, '');
        t = t.replace(/\bgrátis\b/gi, ' ').replace(/\s+/g, ' ').trim();
        t = t.replace(/^[\s·|-]+/, '').trim();
        let cidade = '';
        // Cidade conhecida colada no fim do título: "...laranjaFortaleza, CE".
        for (const nome of CIDADES_CONHECIDAS) {
            const re = new RegExp(`^(.*?)${nome.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')},\\s*(${UFS_BR})\\b\\s*$`, 'i');
            const m = t.match(re);
            if (m) {
                cidade = `${nome}, ${m[2].toUpperCase()}`;
                t = m[1].trim();
                break;
            }
        }
        if (!cidade) {
            // "Título qualquer Cidade, UF" ou só "Cidade, UF" no fim.
            const re = new RegExp(`^(.*?)([A-ZÀ-Ú][a-zà-ú'’.-]+(?: [A-ZÀ-Ú][a-zà-ú'’.-]+)*),\\s*(${UFS_BR})\\s*$`);
            const m = t.match(re);
            if (m && cidadePareceValida(`${m[2]}, ${m[3]}`)) {
                cidade = `${m[2]}, ${m[3].toUpperCase()}`;
                t = m[1].trim();
            }
        }
        // Sobra que é só a cidade não vira título.
        if (t && cidadePareceValida(t) && !cidade) { cidade = t; t = ''; }
        return { titulo: t.length > 2 ? t : '', cidade };
    }
    // Lê título/cidade das linhas do card; fallback no texto completo colado.
    function analisarLinhasCard(linhas) {
        const uteis = (linhas || []).map(l => String(l || '').trim()).filter(Boolean);
        let cidade = uteis.find(l => cidadePareceValida(l)) || '';
        let titulo = uteis.find(l =>
            !/^(vendido|pendente|reservado)$/i.test(l) &&
            !l.includes('R$') && !/^grátis$/i.test(l) && !/^gratuito$/i.test(l) &&
            l !== cidade && !cidadePareceValida(l) && l.length > 2) || '';
        // Título colado com selo/preço/cidade na mesma linha também descola.
        if (titulo && (new RegExp(`,\\s*(${UFS_BR})\\s*$`).test(titulo) ||
                /^(vendido|pendente|reservado|gratuito)(?=[A-ZÀ-Ú])/.test(titulo) || titulo.includes('R$'))) {
            const extraido = extrairTituloCidadeDeTexto(titulo);
            if (extraido.titulo) titulo = extraido.titulo;
            if (!cidade && extraido.cidade) cidade = extraido.cidade;
        }
        if (!titulo || !cidade) {
            const extraido = extrairTituloCidadeDeTexto(uteis.join(' '));
            if (!titulo) titulo = extraido.titulo;
            if (!cidade) cidade = extraido.cidade;
        }
        return { titulo: titulo || 'Sem título', cidade: cidadePareceValida(cidade) ? cidade : '' };
    }
    // Repara registro antigo contaminado: título real estava no campo cidade.
    function repararTituloCidadeRegistro(r) {
        if (!r) return r;
        const tituloRuim = !r.titulo || r.titulo === 'Sem título';
        const cidadeRuim = r.cidade && !cidadePareceValida(r.cidade);
        if (tituloRuim || cidadeRuim) {
            const fonte = [r.cidade, r.descricao, r.observacao]
                .filter(x => x && !cidadePareceValida(x)).join(' ');
            const extraido = extrairTituloCidadeDeTexto(fonte);
            if (tituloRuim && extraido.titulo) r.titulo = extraido.titulo;
            if (cidadeRuim) r.cidade = extraido.cidade || '';
            else if (!r.cidade && extraido.cidade) r.cidade = extraido.cidade;
        }
        return r;
    }
    function obterBanco() {
        const b = GM_getValue(CHAVE_BANCO, null);
        if (b && b.itens) return b;
        return { versao: 1, itens: {} };
    }
    function salvarBanco(banco) {
        GM_setValue(CHAVE_BANCO, banco);
        // v0.57.7: funil central das mudanças do banco (salvar/ocultar/coletar/
        // verificar/importar passam por aqui via sincronizarBanco/flush) ->
        // agenda a sincronização dos salvos com debounce. Nunca quebra o Helper.
        try { agendarSyncSalvos('banco'); } catch (e) { /* sync é acessório */ }
    }
    function statusDoItemLista(item) {
        if (!item) return 'ativo';
        if (item.vendido === true || (item.historico && item.historico.some(h => h.includes('VENDIDO')))) return 'vendido';
        if (item.indisponivel) return 'excluido';
        return 'ativo';
    }
    function mesclarRegistroBanco(banco, url, dados) {
        const agora = new Date().toISOString();
        const atual = repararTituloCidadeRegistro({ ...(banco.itens[url] || {}) });
        // "Sem título" e cidade contaminada não sobrescrevem dado bom; se o
        // título real veio colado no campo cidade, descola antes de mesclar.
        let tituloDados = dados.titulo && dados.titulo !== 'Sem título' ? dados.titulo : '';
        let cidadeDados = dados.cidade || '';
        if (cidadeDados && !cidadePareceValida(cidadeDados)) {
            const extraido = extrairTituloCidadeDeTexto(cidadeDados);
            if (!tituloDados) tituloDados = extraido.titulo;
            cidadeDados = extraido.cidade;
        }
        const titulo = tituloDados || atual.titulo || '';
        const descricao = dados.descricao || atual.descricao || '';
        const cls = classificarMarcaModelo(titulo, descricao || dados.observacao || atual.observacao || '');
        const origens = new Set([...(atual.origens || []), ...(dados.origens || [])]);
        const statusNovo = dados.status || atual.status || 'ativo';
        // v0.57.41: status da casa mora em statusCasa no banco (status
        // aqui é verificação ativo/vendido/excluído). Merge: statusEm
        // mais novo vence; coleta sem statusCasa não mexe no guardado.
        const statusCasaDados = dados.statusCasa || dados.status_casa ||
            ((dados.origens || []).includes('gelado') ? 'gelada'
                : (dados.origens || []).includes('contato') ? 'contato' : null);
        const statusEmDadosMs = Date.parse(dados.statusEm || dados.status_em ||
            (statusCasaDados === 'gelada' ? dados.geladoEm : statusCasaDados === 'contato' ? dados.contatoEm : '') || '') || 0;
        const statusCasaAtual = atual.statusCasa ||
            ((atual.origens || []).includes('gelado') ? 'gelada'
                : (atual.origens || []).includes('contato') ? 'contato' : null);
        const statusEmAtualMs = Date.parse(atual.statusEm ||
            (statusCasaAtual === 'gelada' ? atual.geladoEm : statusCasaAtual === 'contato' ? atual.contatoEm : '') || '') || 0;
        const dadosVencemStatus = !!statusCasaDados &&
            (!statusCasaAtual || statusEmDadosMs >= statusEmAtualMs);
        // Quem foi pra Ocultos não guarda statusCasa velho no banco.
        const foiPraOcultos = (dados.origens || []).includes('descartado') && !statusCasaDados;
        const statusCasaFinal = foiPraOcultos ? null
            : dadosVencemStatus ? statusCasaDados : statusCasaAtual;
        const statusEmFinalMs = foiPraOcultos ? 0
            : dadosVencemStatus ? statusEmDadosMs : statusEmAtualMs;
        const denunciadoMs = Math.max(denunciadoEmDe(dados), denunciadoEmDe(atual));
        const historico = [...new Set([...(atual.historico || []), ...(dados.historico || [])])];
        banco.itens[url] = {
            id: (String(url).match(/\/item\/(\d+)/) || [])[1] || atual.id || null,
            url,
            titulo,
            preco: dados.preco || atual.preco || '',
            cidade: cidadeDados || atual.cidade || '',
            descricao,
            marca: cls.marca,
            modelo: cls.modelo,
            categoria: cls.categoria,
            status: statusNovo,
            origens: [...origens],
            observacao: melhorObservacao([dados, atual]).texto,
            observacaoEm: (() => { const m = melhorObservacao([dados, atual]); return m.em ? new Date(m.em).toISOString() : null; })(),
            observacaoApagadaEm: (() => { const m = melhorObservacao([dados, atual]); return m.apagadaEm ? new Date(m.apagadaEm).toISOString() : null; })(),
            query: preservarQuery(dados.query, url, atual),
            primeiraVezVisto: atual.primeiraVezVisto || dados.primeiraVezVisto || agora,
            ultimaVezVisto: dados.ultimaVezVisto || agora,
            vendidoEm: atual.vendidoEm || (statusNovo === 'vendido' ? (dados.vendidoEm || agora) : null),
            historico,
            vendedor: dados.vendedor || atual.vendedor || null,
            imagem: dados.imagem || atual.imagem || '',
            // v0.57.0: verificação de não identificado sobrevive à mescla/sync.
            tituloOriginal: dados.tituloOriginal || atual.tituloOriginal || '',
            modeloSalvo: dados.modeloSalvo || atual.modeloSalvo || '',
            geladoMotivo: dados.geladoMotivo || atual.geladoMotivo || '',
            geladoEm: dados.geladoEm || atual.geladoEm || null,
            contatoMotivo: dados.contatoMotivo || atual.contatoMotivo || '',
            contatoEm: dados.contatoEm || atual.contatoEm || null,
            statusCasa: statusCasaFinal || null,
            statusEm: statusEmFinalMs ? new Date(statusEmFinalMs).toISOString() : null,
            denunciadoEm: denunciadoMs ? new Date(denunciadoMs).toISOString() : null,
            threadUrl: linkConversaDe(dados) || linkConversaDe(atual) || '',
            verificadoEm: dados.verificadoEm || atual.verificadoEm || null,
            verificacaoResultado: dados.verificacaoResultado || atual.verificacaoResultado || null
        };
        return banco.itens[url];
    }
    // v0.57.43 local-first: sincronizarBanco() NÃO reconcilia mais no
    // clique. A lista local já foi gravada por quem chamou (fonte da
    // verdade); o banco unificado é derivado e reconcilia em fundo:
    // após ~2,5s sem ação (idle quando dá), ao sair de perto
    // (hidden/blur/pagehide) ou forçado antes de exportar, montar
    // pacote de sync, itensVendidosBanco, verificação e coleta.
    let bancoPendente = false;
    let bancoTimer = null;
    function agendarReconciliacaoBanco() {
        bancoPendente = true;
        try { agendarSyncSalvos('local'); } catch (e) { /* sync é acessório */ }
        clearTimeout(bancoTimer);
        bancoTimer = setTimeout(() => {
            bancoTimer = null;
            const rodar = () => { if (bancoPendente) sincronizarBanco({ forcar: true }); };
            if (typeof requestIdleCallback === 'function') {
                requestIdleCallback(rodar, { timeout: 2000 });
            } else rodar();
        }, 2500);
    }
    function flushBancoPendente() {
        if (!bancoPendente) return null;
        return sincronizarBanco({ forcar: true });
    }
    // Migração/sincronização: listas antigas -> banco, preservando coletados.
    function sincronizarBanco(opcoes) {
        if (!(opcoes && opcoes.forcar)) {
            agendarReconciliacaoBanco();
            return obterBanco();
        }
        clearTimeout(bancoTimer); bancoTimer = null;
        bancoPendente = false;
        limparDuplicatasListas();
        const banco = obterBanco();
        // v0.54.2: reclassifica registros antigos (modelo era recorte do título).
        // v0.56.0: antes repara "Sem título"/cidade contaminada descolando o
        // título real do texto guardado, depois reclassifica.
        if (banco.classificadorVersao !== 4) {
            Object.values(banco.itens).forEach(r => {
                repararTituloCidadeRegistro(r);
                const cls = classificarMarcaModelo(r.titulo, r.descricao || r.observacao || '');
                r.marca = cls.marca; r.modelo = cls.modelo; r.categoria = cls.categoria;
            });
            banco.classificadorVersao = 4;
        }
        const notas = obterNotas(), ocultos = obterOcultos();
        // v0.57.38 recuperação: observação vazia na casa volta da cópia
        // do banco unificado; limpeza explícita mais nova não ressuscita.
        // v0.57.39: quem caiu em GERAL volta pro grupo do banco/histórico/modelo.
        {
            const obsBanco = {};
            const copiaBanco = {};
            Object.entries(banco.itens || {}).forEach(([u, r]) => {
                copiaBanco[extrairAdId(u) || u] = r;
                if (obsDeItem(r)) obsBanco[extrairAdId(u) || u] = r;
            });
            [notas, ocultos].forEach(dict => {
                Object.entries(dict || {}).forEach(([url, d]) => {
                    if (queryValidaDe(d)) return;
                    const rec = queryRecuperavel(d, copiaBanco[extrairAdId(url) || url]);
                    if (rec) d.query = rec;
                });
            });
            [[CHAVE_NOTAS, notas, 'texto'], [CHAVE_OCULTOS, ocultos, 'comentario']
            ].forEach(([chave, dict, campo]) => {
                let mudou = false;
                Object.entries(dict || {}).forEach(([url, d]) => {
                    if (obsDeItem(d)) return;
                    const copia = obsBanco[extrairAdId(url) || url];
                    if (!copia) return;
                    const melhor = melhorObservacao([d, copia]);
                    if (!melhor.texto) return;
                    d[campo] = melhor.texto;
                    if (campo === 'texto') d.comentario = melhor.texto;
                    if (melhor.em) d.obsEm = new Date(melhor.em).toISOString();
                    mudou = true;
                });
                if (mudou) GM_setValue(chave, dict);
            });
        }
        GM_setValue(CHAVE_NOTAS, notas); GM_setValue(CHAVE_OCULTOS, ocultos);
        Object.entries(notas).forEach(([url, d]) => {
            const st = statusCasaDe(d);
            mesclarRegistroBanco(banco, url, {
                titulo: d.titulo, preco: d.preco, cidade: d.localizacao, status: statusDoItemLista(d),
                origens: st === 'gelada' ? ['salvo', 'gelado'] : st === 'contato' ? ['salvo', 'contato'] : ['salvo'],
                observacao: d.texto || '', obsEm: d.obsEm || null, observacaoApagadaEm: d.observacaoApagadaEm || null,
                query: d.query, historico: d.historico,
                tituloOriginal: d.tituloOriginal || '', modeloSalvo: d.modeloSalvo || '',
                geladoMotivo: d.geladoMotivo || '', geladoEm: d.geladoEm || null,
                contatoMotivo: d.contatoMotivo || '', contatoEm: d.contatoEm || null,
                statusCasa: st, statusEm: d.statusEm || null,
                denunciadoEm: d.denunciadoEm || null, threadUrl: linkConversaDe(d),
                vendedor: d.vendedor, imagem: d.imagem,
                ultimaVezVisto: banco.itens[url] ? banco.itens[url].ultimaVezVisto : undefined
            });
        });
        Object.entries(ocultos).forEach(([url, d]) => mesclarRegistroBanco(banco, url, {
            titulo: d.titulo, preco: d.preco, cidade: d.localizacao, status: statusDoItemLista(d),
            origens: ['descartado'], observacao: d.comentario || '', obsEm: d.obsEm || null, observacaoApagadaEm: d.observacaoApagadaEm || null, query: d.query, historico: d.historico,
            tituloOriginal: d.tituloOriginal || '', modeloSalvo: d.modeloSalvo || '',
            denunciadoEm: d.denunciadoEm || null, threadUrl: linkConversaDe(d),
            vendedor: d.vendedor, imagem: d.imagem, ultimaVezVisto: banco.itens[url] ? banco.itens[url].ultimaVezVisto : undefined
        }));
        // Item que saiu da casa/ocultos e nunca foi coletado sai do banco.
        Object.keys(banco.itens).forEach(url => {
            const r = banco.itens[url];
            const nasListas = notas[url] || ocultos[url];
            if (!nasListas) {
                r.origens = (r.origens || []).filter(o => o === 'coletado');
                if (r.origens.length === 0) delete banco.itens[url];
            } else {
                const st = notas[url] ? statusCasaDe(notas[url]) : null;
                r.origens = (r.origens || []).filter(o => o === 'coletado' ||
                    (o === 'salvo' && notas[url]) || (o === 'descartado' && ocultos[url]) ||
                    (o === 'gelado' && st === 'gelada') || (o === 'contato' && st === 'contato'));
            }
        });
        salvarBanco(banco);
        return banco;
    }
    // Registra um card coletado; se já era salvo/descartado, atualiza a lista também.
    function registrarColetado(url, dados) {
        const banco = obterBanco();
        const jaExistia = !!banco.itens[url];
        const reg = mesclarRegistroBanco(banco, url, { ...dados, origens: ['coletado'] });
        salvarBanco(banco);
        if (dados.status === 'vendido') {
            const notas = obterNotas(), ocultos = obterOcultos();
            let mudou = false;
            [notas, ocultos].forEach(dict => {
                if (dict[url] && !dict[url].vendido) {
                    dict[url].vendido = true; dict[url].indisponivel = true;
                    dict[url].historico = [...(dict[url].historico || []), `[${dataFormatada()}] Marcado como VENDIDO (coleta)`];
                    mudou = true;
                }
            });
            if (mudou) { GM_setValue(CHAVE_NOTAS, notas); GM_setValue(CHAVE_OCULTOS, ocultos); }
        }
        return { reg, novo: !jaExistia };
    }
    function itensVendidosBanco(dias) {
        const banco = sincronizarBanco({ forcar: true });
        const limite = dias ? Date.now() - dias * 86400000 : 0;
        return Object.values(banco.itens)
            .filter(r => ['vendido', 'pendente', 'reservado'].includes(r.status))
            .filter(r => {
                const t = Date.parse(r.vendidoEm || r.ultimaVezVisto || '') || 0;
                return !dias || t >= limite;
            })
            .sort((a, b) => (Date.parse(b.vendidoEm || b.ultimaVezVisto) || 0) - (Date.parse(a.vendidoEm || a.ultimaVezVisto) || 0));
    }
    function resumoVendidos(itens) {
        const mapa = {}, outros = {};
        itens.forEach(r => {
            const chave = `${r.marca || 'Outra'} | ${r.modelo || 'não identificado'}`;
            const alvo = r.categoria === 'nao-celular' ? outros : mapa;
            alvo[chave] = (alvo[chave] || 0) + 1;
        });
        const ord = (o) => Object.entries(o).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
        return { celulares: ord(mapa), outros: ord(outros) };
    }
    // Export pra IA contar: instrução + vendidos do período, texto limpo.
    function textoVendidosParaIA(dias) {
        const itens = itensVendidosBanco(dias);
        const periodo = dias ? `coletados nos últimos ${dias} dias` : 'todo o período coletado';
        const cab = [
            `Abaixo estão ${itens.length} anúncios de celular marcados como vendidos/pendentes/reservados no Facebook Marketplace (Fortaleza e região, ${periodo}), coletados pelo meu script. Atenção: o período é o da coleta (quando o anúncio foi visto vendido), não o da publicação — a busca de vendidos usa o filtro de dias desde a publicação escolhido na coleta.`,
            'Tarefa: identifique marca e modelo de cada anúncio pelo título e descrição (título pode estar bagunçado, com defeito, retirada de peças, armazenamento e bateria misturados — ignore isso e ache o modelo).',
            'Devolva uma tabela por marca/modelo com: quantidade vendida, preço médio, preço mediano, menor e maior preço. Ordene da maior quantidade pra menor. Separe no fim os não-celulares (notebook, fone, bike etc.) e os que não der pra identificar o modelo.',
            ''
        ].join('\n');
        const linhas = itens.map((r, i) => {
            const partes = [`${i + 1}. [${r.status}] ${r.titulo || 'Sem título'}`];
            if (r.descricao) partes.push(`   Descrição: ${String(r.descricao).replace(/\s+/g, ' ').slice(0, 300)}`);
            partes.push(`   Preço: ${formatarETratarPreco(r.preco) || r.preco || '?'} · Cidade: ${r.cidade || '?'} · ${r.url}`);
            return partes.join('\n');
        });
        return { texto: cab + linhas.join('\n'), total: itens.length };
    }
    function copiarTextoHelper(texto, concluir) {
        const fallback = () => {
            const ta = document.createElement('textarea');
            ta.value = texto; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); } catch (e) { /* sem clipboard */ }
            ta.remove(); concluir();
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(texto).then(concluir).catch(fallback);
        } else fallback();
    }
    function baixarArquivo(nome, conteudo, tipo) {
        const blob = new Blob([conteudo], { type: tipo });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = nome;
        document.body.appendChild(a); a.click();
        setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    }
    function exportarVendidosTsv(dias) {
        const itens = itensVendidosBanco(dias);
        const linhas = itens.map(r => [r.marca, r.modelo, r.status, r.titulo, r.preco, r.cidade,
            (r.origens || []).join('+'), r.vendidoEm || '', r.url].join('\t'));
        const tsv = 'Marca\tModelo\tStatus\tNome\tPreço\tCidade\tOrigem\tVendido em\tLink\n' + linhas.join('\n');
        baixarArquivo(`vendidos-marketplace-${dias ? dias + 'dias-' : ''}${new Date().toISOString().slice(0, 10)}.tsv`, tsv, 'text/tab-separated-values;charset=utf-8');
        return itens.length;
    }
    // Merge de registros vindos de fora (import/sync) na casa/ocultos:
    // status mais novo (statusEm) vence, observação vazia e query
    // 'geral' nunca sobrescrevem (travas v0.57.38/39). Pacote antigo
    // com listas separadas em contato/gelada funde virando status.
    function mesclarImportadosCasaOcultos(casaCandidatos, ocultosCandidatos) {
        let mesclados = 0;
        const notas = obterNotas(), ocultos = obterOcultos();
        const porIdCasa = new Map();
        (casaCandidatos || []).forEach(c => {
            if (!c || !c.url || !c.item) return;
            const chave = extrairAdId(c.url) || cleanAdUrl(c.url);
            if (!porIdCasa.has(chave)) porIdCasa.set(chave, []);
            porIdCasa.get(chave).push({ url: cleanAdUrl(c.url), item: c.item, lista: c.lista });
        });
        porIdCasa.forEach(candidatos => {
            const url = candidatos[0].url;
            const id = extrairAdId(url);
            const urlLocal = Object.keys(notas).find(u => u === url || (id && extrairAdId(u) === id));
            const urlOcultoLocal = Object.keys(ocultos).find(u => u === url || (id && extrairAdId(u) === id));
            const importado = fundirRegistrosCasa(candidatos);
            if (!importado) return;
            if (urlLocal) {
                notas[urlLocal] = fundirRegistrosCasa([
                    { url: urlLocal, item: notas[urlLocal] },
                    { url, item: importado }
                ]) || notas[urlLocal];
                mesclados++;
            } else if (urlOcultoLocal) {
                const carimboImportado = statusEmDe(importado) || carimboMovimento(importado);
                const carimboOculto = carimboMovimento(ocultos[urlOcultoLocal]);
                if (statusCasaDe(importado) !== 'interesse' || carimboImportado >= carimboOculto) {
                    notas[url] = fundirRegistrosCasa([
                        { url, item: importado },
                        { url: urlOcultoLocal, item: { ...ocultos[urlOcultoLocal], texto: ocultos[urlOcultoLocal].comentario }, lista: 'interesse' }
                    ]) || importado;
                    // O candidato do oculto não pode rebaixar o status importado.
                    notas[url] = normalizarRegistroCasa(notas[url], statusCasaDe(importado),
                        statusEmDe(importado) || carimboImportado);
                    delete ocultos[urlOcultoLocal];
                    mesclados++;
                }
            } else {
                notas[url] = importado;
                mesclados++;
            }
        });
        (ocultosCandidatos || []).forEach(c => {
            if (!c || !c.url || !c.item) return;
            const url = cleanAdUrl(c.url);
            const id = extrairAdId(url);
            const urlCasa = Object.keys(notas).find(u => u === url || (id && extrairAdId(u) === id));
            const urlOculto = Object.keys(ocultos).find(u => u === url || (id && extrairAdId(u) === id));
            if (urlCasa) {
                const casa = notas[urlCasa];
                const carimboOcultoImp = carimboMovimento(c.item);
                const carimboCasa = statusEmDe(casa) || carimboMovimento(casa);
                if (statusCasaDe(casa) === 'interesse' && carimboOcultoImp > carimboCasa) {
                    ocultos[url] = { ...c.item, comentario: obsDeItem(c.item) || obsDeItem(casa) };
                    delete notas[urlCasa];
                    mesclados++;
                }
                return;
            }
            if (urlOculto) {
                const melhorObs = melhorObservacao([ocultos[urlOculto], c.item]);
                ocultos[urlOculto].comentario = melhorObs.texto;
                if (melhorObs.em) ocultos[urlOculto].obsEm = new Date(melhorObs.em).toISOString();
                ocultos[urlOculto].historico = [...new Set([
                    ...(ocultos[urlOculto].historico || []), ...(c.item.historico || [])])];
                ocultos[urlOculto].query = queryValidaDe(ocultos[urlOculto], c.item) ||
                    ocultos[urlOculto].query || 'geral';
                if (c.item.vendido) { ocultos[urlOculto].vendido = true; ocultos[urlOculto].indisponivel = true; }
            } else {
                ocultos[url] = { ...c.item, comentario: obsDeItem(c.item) };
                mesclados++;
            }
        });
        GM_setValue(CHAVE_NOTAS, notas);
        GM_setValue(CHAVE_OCULTOS, ocultos);
        return mesclados;
    }
    function registroDeItemPacote(item) {
        const d = item || {};
        return {
            titulo: d.titulo || '', tituloOriginal: d.titulo_original || d.tituloOriginal || '',
            modeloSalvo: d.modelo_salvo || d.modeloSalvo || '',
            preco: d.preco || '', localizacao: d.localizacao || '',
            query: d.categoria || d.query || 'geral',
            texto: d.observacao || d.texto || d.comentario || '',
            comentario: d.observacao || d.comentario || d.texto || '',
            obsEm: d.observacao_em || d.obsEm || null,
            observacaoApagadaEm: d.observacao_apagada_em || d.observacaoApagadaEm || null,
            vendedor: d.vendedor || null, imagem: d.imagem || '',
            vendido: !!d.vendido, indisponivel: !!d.indisponivel,
            statusPreco: d.status_preco || d.statusPreco || 'igual',
            historico: d.historico || [],
            geladoMotivo: d.gelado_motivo || d.geladoMotivo || '',
            geladoEm: d.gelado_em || d.geladoEm || null,
            contatoMotivo: d.contato_motivo || d.contatoMotivo || '',
            contatoEm: d.contato_em || d.contatoEm || null,
            listaEm: d.lista_em || d.listaEm || null,
            status: d.status || null,
            statusEm: d.status_em || d.statusEm || null,
            denunciadoEm: d.denunciado_em || d.denunciadoEm || null,
            threadUrl: d.conversa_url || d.thread_url || d.threadUrl || '',
            origemCadastro: d.origem_cadastro || d.origemCadastro || null,
            anotacaoCelularEm: d.anotacao_celular_em || d.anotacaoCelularEm || null
        };
    }
    // Receber pacote de sync/export (novo ou antigo): anuncios_salvos é
    // a casa toda com status por item; anuncios_em_contato/gelados são
    // subconjuntos legados — no pacote antigo, são eles que trazem o
    // status. Tudo funde por id canônico, status mais novo vence.
    function fundirPacoteSalvos(pacote) {
        if (!pacote || typeof pacote !== 'object') return 0;
        const casa = [], ocultosLista = [];
        const juntar = (listaPacote, lista) => {
            ((listaPacote && listaPacote.todos) || []).forEach(item => {
                if (item && item.url) casa.push({ url: item.url, item: registroDeItemPacote(item), lista });
            });
        };
        juntar(pacote.anuncios_salvos, null);
        juntar(pacote.anuncios_em_contato, 'contato');
        juntar(pacote.anuncios_gelados, 'gelada');
        ((pacote.anuncios_ocultos && pacote.anuncios_ocultos.todos) || []).forEach(item => {
            if (item && item.url) ocultosLista.push({ url: item.url, item: registroDeItemPacote(item) });
        });
        if (!casa.length && !ocultosLista.length) return 0;
        return mesclarImportadosCasaOcultos(casa, ocultosLista);
    }
    // Importação mesclando sem duplicar (export novo ou backup antigo).
    function importarBancoJson(pacote) {
        let mesclados = 0;
        const banco = obterBanco();
        const itensImp = (pacote && pacote.banco_unificado && pacote.banco_unificado.itens) || {};
        Object.entries(itensImp).forEach(([url, r]) => { mesclarRegistroBanco(banco, url, r); mesclados++; });
        salvarBanco(banco);
        const bruto = (pacote && pacote.dados_brutos_backup) || {};
        const temBrutoListas = [CHAVE_NOTAS, CHAVE_OCULTOS, CHAVE_GELADOS, CHAVE_EM_CONTATO]
            .some(chave => bruto[chave] && Object.keys(bruto[chave]).length);
        if (temBrutoListas) {
            // Backup bruto: notas já podem trazer status; contato/gelada
            // legados viram status na fusão. Sem anuncios_* duplicado.
            const casa = [], ocultosLista = [];
            Object.entries(bruto[CHAVE_NOTAS] || {}).forEach(([url, d]) => casa.push({ url, item: d, lista: null }));
            Object.entries(bruto[CHAVE_EM_CONTATO] || {}).forEach(([url, d]) => casa.push({ url, item: d, lista: 'contato' }));
            Object.entries(bruto[CHAVE_GELADOS] || {}).forEach(([url, d]) => casa.push({ url, item: d, lista: 'gelada' }));
            Object.entries(bruto[CHAVE_OCULTOS] || {}).forEach(([url, d]) => ocultosLista.push({ url, item: d }));
            mesclados += mesclarImportadosCasaOcultos(casa, ocultosLista);
        } else {
            mesclados += fundirPacoteSalvos(pacote);
        }
        // Vereditos por aparelho (v0.57.16): mescla por id de registro.
        const vereditosImp = (pacote && pacote.vereditos_aparelho) || bruto[CHAVE_VEREDITOS_APARELHO] || {};
        if (vereditosImp && typeof vereditosImp === 'object') {
            const atuais = obterVereditosAparelho();
            Object.entries(vereditosImp).forEach(([chaveModelo, grupo]) => {
                if (!grupo || !Array.isArray(grupo.registros)) return;
                if (!atuais[chaveModelo]) atuais[chaveModelo] = { modelo: grupo.modelo || chaveModelo, marca: grupo.marca || '', registros: [] };
                const ids = new Set(atuais[chaveModelo].registros.map(r => r && r.id));
                grupo.registros.forEach(r => {
                    if (r && r.id && !ids.has(r.id)) { atuais[chaveModelo].registros.push(r); mesclados++; }
                });
                atuais[chaveModelo].registros.sort((a, b) => String(a.salvoEm || '').localeCompare(String(b.salvoEm || '')));
            });
            GM_setValue(CHAVE_VEREDITOS_APARELHO, atuais);
        }
        limparDuplicatasListas(true);
        sincronizarBanco({ forcar: true });
        return mesclados;
    }

    // ---- Verificação dos não identificados (v0.57.0) ----
    // Título genérico ("celular", "acabou de chegar") quase sempre tem o
    // modelo na descrição. Resgate fora do app em 20/12: de 328 sem modelo,
    // buscar a descrição reclassificou 96 celulares + 87 não-celulares,
    // sobrando 135 (8,6%). Aqui o mesmo, dentro do Helper: fetch same-origin
    // da página do item (com o login dele), ritmo moderado, progresso e
    // parada; registro marcado como verificado pra não buscar de novo.
    const VERIFICACAO_LIMITES = {
        pausaMs: 2500,          // pausa entre requisições (20/12: sessão web limitada após coleta pesada)
        tetoSessao: 150,        // teto de verificações por clique
        gravarACadaItens: 10,   // grava o banco em lote
        maxErrosSeguidos: 5     // para em erro repetido (bloqueio/login)
    };
    const verificacaoNaoIdentificados = {
        rodando: false, parar: false, total: 0, feitos: 0,
        resgatados: 0, naoCelulares: 0, semModelo: 0, semDescricao: 0, erros: 0,
        resumo: ''
    };
    function registroSemModelo(r) {
        if (!r || r.categoria === 'nao-celular') return false;
        const modelo = String(r.modelo || '');
        return !modelo || modelo === 'não identificado' || modelo.includes('(modelo?)');
    }
    function naoIdentificadosVendidos(dias, forcar) {
        return itensVendidosBanco(dias)
            .filter(registroSemModelo)
            .filter(r => forcar || !r.verificadoEm);
    }
    // Extrai título/descrição do HTML da página do item. Fontes, da mais
    // robusta pra mais fraca: JSON embutido do Relay (redacted_description /
    // marketplace_listing_title), meta og:title/og:description, meta
    // description. Devolve nulls quando a página não traz descrição
    // utilizável (login/checkpoint/anúncio removido) — quem chama conta
    // como "sem descrição nessa via", sem travar a fila.
    function decodificarStringJson(s) {
        try { return JSON.parse('"' + s + '"'); } catch (e) { return ''; }
    }
    function limparTextoExtraido(s) {
        return String(s || '')
            .replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'")
            .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
            .replace(/\s+/g, ' ').trim();
    }
    function extrairTituloDescricaoDoHtml(html) {
        const texto = String(html || '');
        let titulo = '', descricao = '';
        let m = texto.match(/"marketplace_listing_title"\s*:\s*"((?:\\.|[^"\\])*)"/);
        if (m) titulo = decodificarStringJson(m[1]);
        m = texto.match(/"(?:redacted_description|description)"\s*:\s*\{\s*"text"\s*:\s*"((?:\\.|[^"\\])*)"/);
        if (m) descricao = decodificarStringJson(m[1]);
        if (!titulo) {
            m = texto.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']*)["']/i) ||
                texto.match(/<meta[^>]+content=["']([^"']*)["'][^>]+property=["']og:title["']/i);
            if (m) titulo = m[1];
        }
        if (!descricao) {
            m = texto.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']*)["']/i) ||
                texto.match(/<meta[^>]+content=["']([^"']*)["'][^>]+property=["']og:description["']/i) ||
                texto.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
            if (m) descricao = m[1];
        }
        titulo = limparTextoExtraido(titulo).replace(/\s*[|·-]\s*Facebook.*$/i, '').trim();
        descricao = limparTextoExtraido(descricao);
        // og:description genérica do Facebook não é descrição do anúncio.
        if (/^(veja|confira|compre|venda).*(marketplace|facebook)/i.test(descricao) ||
            descricao.length < 8) descricao = '';
        if (/^(facebook|marketplace|entrar|login)$/i.test(titulo)) titulo = '';
        const bloqueado = /checkpoint|login_form|id="login|name="pass"/i.test(texto) && !descricao;
        return { titulo, descricao, bloqueado };
    }
    async function buscarDescricaoItem(url) {
        const resp = await fetch(url, {
            credentials: 'include',
            headers: { 'Accept': 'text/html' }
        });
        if (resp.status === 429) {
            const e = new Error('429'); e.rateLimit = true; throw e;
        }
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        const html = await resp.text();
        return extrairTituloDescricaoDoHtml(html);
    }
    // Fila genérica (busca/pausa injetáveis pra teste): um por vez, pausa
    // entre requisições, para em 429 ou erros seguidos, nunca bloqueia a
    // página (await + setTimeout entre itens).
    async function processarFilaVerificacao(itens, opcoes) {
        const buscar = opcoes.buscar;
        const pausaMs = opcoes.pausaMs != null ? opcoes.pausaMs : VERIFICACAO_LIMITES.pausaMs;
        const dormir = opcoes.dormir || ((ms) => new Promise(r => setTimeout(r, ms)));
        const stats = { feitos: 0, resgatados: 0, naoCelulares: 0, semModelo: 0, semDescricao: 0, erros: 0, motivoParada: '' };
        let errosSeguidos = 0;
        for (const item of itens) {
            if (opcoes.deveParar && opcoes.deveParar()) { stats.motivoParada = 'parada manual'; break; }
            try {
                const achado = await buscar(item);
                errosSeguidos = 0;
                const resultado = opcoes.aplicar(item, achado) || 'sem-modelo';
                if (resultado === 'modelo') stats.resgatados++;
                else if (resultado === 'nao-celular') stats.naoCelulares++;
                else if (resultado === 'sem-descricao') stats.semDescricao++;
                else stats.semModelo++;
            } catch (e) {
                stats.erros++;
                errosSeguidos++;
                if (e && e.rateLimit) { stats.motivoParada = 'Facebook limitou (429) — parei pra não tomar bloqueio'; break; }
                if (errosSeguidos >= VERIFICACAO_LIMITES.maxErrosSeguidos) {
                    stats.motivoParada = `${errosSeguidos} erros seguidos (login/bloqueio?) — parei`;
                    break;
                }
            }
            stats.feitos++;
            if (opcoes.aoProgresso) opcoes.aoProgresso(stats, itens.length);
            if (stats.feitos < itens.length) await dormir(pausaMs);
        }
        return stats;
    }
    function atualizarProgressoVerificacao() {
        const v = verificacaoNaoIdentificados;
        const el = document.getElementById('verificacao-progresso');
        if (el) {
            const texto = v.rodando
                ? `Verificando não identificados… ${v.feitos}/${v.total} · ${v.resgatados} com modelo · ${v.naoCelulares} não-celulares · ${v.semDescricao} sem descrição`
                : (v.resumo || '');
            if (el.textContent !== texto) el.textContent = texto;
        }
        const btn = document.getElementById('btn-verificar-nao-identificados');
        if (btn && v.rodando) btn.textContent = '⏹ Parar verificação';
    }
    async function alternarVerificacaoNaoIdentificados() {
        const v = verificacaoNaoIdentificados;
        if (v.rodando) {
            v.parar = true;
            notificar('Parando a verificação de não identificados…', 'progresso', { chave: 'verificacao' });
            return;
        }
        const chkForcar = document.getElementById('chk-reverificar-nao-identificados');
        const forcar = !!(chkForcar && chkForcar.checked);
        const alvos = naoIdentificadosVendidos(periodoVendidosDias, forcar)
            .slice(0, VERIFICACAO_LIMITES.tetoSessao);
        if (!alvos.length) {
            v.resumo = 'Nenhum não identificado pendente no período — tudo já verificado ou classificado.';
            notificar(v.resumo, 'info', { chave: 'verificacao' });
            atualizarProgressoVerificacao();
            return;
        }
        sincronizarBanco({ forcar: true });
        const banco = obterBanco();
        Object.assign(v, { rodando: true, parar: false, total: alvos.length, feitos: 0,
            resgatados: 0, naoCelulares: 0, semModelo: 0, semDescricao: 0, erros: 0, resumo: '' });
        atualizarProgressoVerificacao();
        notificar(`Verificando não identificados… 0/${alvos.length}`, 'progresso', { chave: 'verificacao' });
        let desdeUltimaGravacao = 0;
        const stats = await processarFilaVerificacao(alvos, {
            buscar: (r) => buscarDescricaoItem(r.url),
            deveParar: () => v.parar,
            aplicar: (r, achado) => {
                const reg = banco.itens[r.url];
                if (!reg) return 'sem-modelo';
                reg.verificadoEm = new Date().toISOString();
                if (!achado || (!achado.descricao && !achado.titulo)) {
                    reg.verificacaoResultado = 'sem-descricao';
                    return 'sem-descricao';
                }
                if (achado.descricao) reg.descricao = achado.descricao.slice(0, 500);
                // Título da página só troca se o atual é genérico e o novo é melhor.
                const tituloAtualGenerico = registroSemModelo(reg) &&
                    !classificarMarcaModelo(reg.titulo, '').modelo.includes('(') &&
                    classificarMarcaModelo(reg.titulo, '').modelo === 'não identificado';
                if (achado.titulo && tituloAtualGenerico &&
                    classificarMarcaModelo(achado.titulo, '').modelo !== 'não identificado') {
                    reg.titulo = achado.titulo;
                }
                const cls = classificarMarcaModelo(reg.titulo, reg.descricao || reg.observacao || '');
                reg.marca = cls.marca; reg.modelo = cls.modelo; reg.categoria = cls.categoria;
                reg.verificacaoResultado = cls.categoria === 'nao-celular' ? 'nao-celular'
                    : (registroSemModelo(reg) ? 'sem-modelo' : 'modelo');
                return reg.verificacaoResultado === 'modelo' ? 'modelo'
                    : reg.verificacaoResultado === 'nao-celular' ? 'nao-celular' : 'sem-modelo';
            },
            aoProgresso: (s) => {
                Object.assign(v, { feitos: s.feitos, resgatados: s.resgatados,
                    naoCelulares: s.naoCelulares, semModelo: s.semModelo,
                    semDescricao: s.semDescricao, erros: s.erros });
                if (++desdeUltimaGravacao >= VERIFICACAO_LIMITES.gravarACadaItens) {
                    salvarBanco(banco); desdeUltimaGravacao = 0;
                }
                atualizarProgressoVerificacao();
                notificar(`Verificando não identificados… ${v.feitos}/${v.total} · ${v.resgatados} com modelo`,
                    'progresso', { chave: 'verificacao' });
            }
        });
        salvarBanco(banco);
        v.rodando = false;
        const restantes = naoIdentificadosVendidos(periodoVendidosDias, false).length;
        v.resumo = `Verificação ${stats.motivoParada ? 'parada (' + stats.motivoParada + ')' : 'concluída'}: ` +
            `${stats.feitos}/${alvos.length} verificados · ${stats.resgatados} ganharam modelo · ` +
            `${stats.naoCelulares} não-celulares · ${stats.semModelo} seguem sem modelo · ` +
            `${stats.semDescricao} sem descrição utilizável nessa via · ${stats.erros} erros. ` +
            `Restam ${restantes} não identificados no período.`;
        notificar(v.resumo, stats.motivoParada ? 'info' : 'sucesso', { chave: 'verificacao' });
        renderizarConteudoJanela();
        atualizarProgressoVerificacao();
        // v0.57.7: estado final da verificação vai pro app da barra lateral.
        try { agendarSyncSalvos('verificacao'); } catch (e) { /* sync é acessório */ }
    }

    // ---- Coletor de vendidos da busca (scrapper integrado) ----
    // v0.54.1: correção do travamento. A v0.54.0 observava document.body sem
    // throttle e, a cada mutação, varria span/div + todos os cards com innerText
    // e gravava o banco inteiro por item — e a própria atualização do texto de
    // progresso mutava o DOM, disparando o observer de novo: loop de realimentação
    // que congelava a página ("Página sem resposta").
    // Agora: só em página de busca/listagem, observer ignora o painel do Helper,
    // só enfileira nós adicionados, processa em fatias curtas com setTimeout,
    // grava em lote e tem limites de tempo/quantidade.
    const COLETA_LIMITES = {
        tempoMaxMs: 5 * 60 * 1000,   // 5 minutos por coleta
        maxCardsExaminados: 2500,
        maxVendidos: 700,
        fatiaMs: 8,                  // orçamento de CPU por fatia
        fatiaCards: 60,              // teto de cards por fatia
        debounceMs: 700,             // espera mínima entre processamentos
        scrollMs: 3500,        // rolagem mais lenta: menos carga por minuto na sessão
        gravarACadaItens: 25,
        gravarACadaMs: 3000
    };
    const coletaVendidos = {
        rodando: false, vistos: 0, novos: 0, atualizados: 0, examinados: 0,
        timer: null, observer: null, fila: [], urlsNestaColeta: new Set(),
        bancoMemoria: null, notasMemoria: null, ocultosMemoria: null,
        pendentesGravar: 0, ultimoFlush: 0, inicio: 0, processandoAgendado: false,
        divisor: null, motivoParada: ''
    };
    function paginaEhBuscaMarketplace() {
        const p = window.location.pathname;
        if (p.includes('/marketplace/item/')) return false;
        return p === '/marketplace' || p === '/marketplace/' ||
            p.startsWith('/marketplace/search') ||
            p.startsWith('/marketplace/category/') ||
            p.startsWith('/marketplace/browse') ||
            /^\/marketplace\/[^/]+\/(search|category|browse)/.test(p);
    }
    function dentroDoPainelHelper(no) {
        // UI do Helper = janela principal + painel de compra. O painel
        // de compra tem links de anúncio próprios (ref. dos vereditos
        // salvos): sem incluí-lo aqui, o processador da grade tratava
        // cada veredito como card e o colapsava no tick seguinte
        // (v0.57.22: "abre e fecha em 2s" — a lista seguia aberta no
        // estado, mas os itens ganhavam data-tm-oculto/display:none,
        // porque o painel, apensado ao fim do body, fica depois do
        // cabeçalho de resultados distantes na ordem do documento).
        const alvo = no && (no.nodeType === 1 ? no : no.parentNode);
        if (!alvo) return false;
        const janela = document.getElementById('janela-flutuante-mp');
        if (janela && janela.contains(alvo)) return true;
        const painelCompra = document.getElementById('painel-compra-mp');
        return !!(painelCompra && painelCompra.contains(alvo));
    }
    // Busca de vendidos do Facebook: availability=out of stock (descoberta do Pedro,
    // 20/12/2026). A página inteira é de fora de estoque, então card sem selo
    // explícito ali também conta como vendido; selo presente manda.
    const CATEGORIA_ELETRONICOS = '479353692612078';
    function montarUrlBuscaVendidos(dias, termo) {
        const q = (termo || '').trim() || 'Eletrônicos';
        // dias pode ser o delta do cache de coleta (ex.: 3), não só 7/30.
        const d = parseInt(dias, 10);
        const params = new URLSearchParams({
            availability: 'out of stock',
            daysSinceListed: String(d > 0 && d <= 90 ? d : 30),
            query: q,
            category_id: CATEGORIA_ELETRONICOS,
            exact: 'false'
        });
        return 'https://www.facebook.com/marketplace/fortaleza/search?' + params.toString();
    }
    function paginaEhBuscaVendidos() {
        try {
            return new URLSearchParams(window.location.search).get('availability') === 'out of stock';
        } catch (e) { return false; }
    }
    // v0.55.1: clicar em "Abrir busca de vendidos" é intenção explícita de
    // abrir E coletar rolando. A intenção fica registrada (GM, validade curta)
    // e é consumida ao cair na busca correspondente — inclusive se o Facebook
    // navegar em SPA sem recarregar o script (verificação no tick). O checkbox
    // de coleta automática continua valendo só pra aberturas manuais da URL.
    const CHAVE_INTENCAO_COLETA = 'fb_mp_intencao_coleta_v1';
    const INTENCAO_VALIDADE_MS = 2 * 60 * 1000;
    function parametrosBuscaVendidos(url) {
        try {
            const u = new URL(url, window.location.href);
            const p = u.searchParams;
            return {
                pathname: u.pathname,
                availability: p.get('availability') || '',
                query: (p.get('query') || '').trim().toLowerCase()
                    .normalize('NFD').replace(/[\u0300-\u036f]/g, ''),
                dias: p.get('daysSinceListed') || ''
            };
        } catch (e) { return null; }
    }
    function mesmaBuscaVendidos(urlAlvo, urlAtual) {
        const a = parametrosBuscaVendidos(urlAlvo);
        const b = parametrosBuscaVendidos(urlAtual);
        if (!a || !b) return false;
        return a.availability === 'out of stock' && b.availability === 'out of stock' &&
            a.query === b.query && a.dias === b.dias;
    }
    function registrarIntencaoColeta(urlAlvo) {
        GM_setValue(CHAVE_INTENCAO_COLETA, { url: urlAlvo, ts: Date.now() });
    }
    function consumirIntencaoColeta() {
        const intencao = GM_getValue(CHAVE_INTENCAO_COLETA, null);
        if (!intencao || !intencao.url) return false;
        if (Date.now() - (intencao.ts || 0) > INTENCAO_VALIDADE_MS) {
            GM_setValue(CHAVE_INTENCAO_COLETA, null);
            return false;
        }
        if (!paginaEhBuscaVendidos() || !paginaEhBuscaMarketplace()) return false;
        if (!mesmaBuscaVendidos(intencao.url, window.location.href)) return false;
        GM_setValue(CHAVE_INTENCAO_COLETA, null);
        return true;
    }
    let inicioColetaAgendado = false;
    function verificarIntencaoColeta() {
        if (obterFilaColeta()) return; // fila de termos tem precedência
        if (coletaVendidos.rodando || inicioColetaAgendado) return;
        if (!consumirIntencaoColeta()) return;
        inicioColetaAgendado = true;
        // Espera curta pros primeiros cards renderizarem; o observer pega o resto.
        setTimeout(() => {
            inicioColetaAgendado = false;
            if (!coletaVendidos.rodando && paginaEhBuscaMarketplace()) alternarColetaVendidos();
        }, 1500);
    }
    // ---- Cache de data da coleta (v0.56.0) ----
    // Se semana que vem ele pesquisar de novo, a busca aproveita os dias já
    // coletados e só incrementa os dias novos. Registra por termo+período a
    // última coleta COMPLETA (fim da lista/divisor) com cobertura; na coleta
    // seguinte, janela já coberta e recente pula o termo, senão reduz
    // daysSinceListed pros dias desde a última coleta + 1 de margem (anúncio
    // vendido continua aparecendo). Dedup do banco é a rede de segurança.
    const CACHE_COLETA_RECENTE_MS = 6 * 60 * 60 * 1000; // <6h: pula
    function chaveCacheColeta(termo, dias) {
        const t = String(termo || '').trim().toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        return `${t}|${dias}`;
    }
    function obterCacheColeta() { return GM_getValue(CHAVE_CACHE_COLETA, {}); }
    function registrarCacheColeta(termo, dias, diasBuscaUsado, coletados) {
        if (!termo || !dias) return;
        const cache = obterCacheColeta();
        const agora = Date.now();
        cache[chaveCacheColeta(termo, dias)] = {
            termo, dias,
            ultimaColeta: new Date(agora).toISOString(),
            coberturaInicio: new Date(agora - dias * 86400000).toISOString(),
            coberturaFim: new Date(agora).toISOString(),
            diasBuscaUsado: diasBuscaUsado || dias,
            coletados: coletados || 0
        };
        GM_setValue(CHAVE_CACHE_COLETA, cache);
    }
    // Decide como coletar um termo: pular (coberto e recente), delta ou tudo.
    function planejarColetaTermo(termo, dias, forcar) {
        if (forcar) return { pular: false, diasBusca: dias, delta: false, motivo: 'forçado' };
        const entrada = obterCacheColeta()[chaveCacheColeta(termo, dias)];
        if (!entrada) return { pular: false, diasBusca: dias, delta: false, motivo: 'sem cache' };
        const idadeMs = Date.now() - (Date.parse(entrada.ultimaColeta) || 0);
        if (idadeMs < CACHE_COLETA_RECENTE_MS) {
            return { pular: true, diasBusca: 0, delta: false, entrada,
                motivo: `já coletado ${formatarDataCurta(entrada.ultimaColeta)} (cobre ${formatarDataCurta(entrada.coberturaInicio)}–${formatarDataCurta(entrada.coberturaFim)})` };
        }
        const diasDesde = Math.floor(idadeMs / 86400000);
        const delta = diasDesde + 1; // +1 dia de margem
        if (delta >= dias) return { pular: false, diasBusca: dias, delta: false, entrada, motivo: 'cache vencido pra janela' };
        return { pular: false, diasBusca: delta, delta: true, entrada,
            motivo: `delta de ${delta} dia(s) desde ${formatarDataCurta(entrada.ultimaColeta)}` };
    }
    function formatarDataCurta(iso) {
        const d = new Date(iso);
        if (isNaN(d)) return '?';
        const p = (n) => String(n).padStart(2, '0');
        return `${p(d.getDate())}/${p(d.getMonth() + 1)}`;
    }
    function formatarDataHoraCurta(iso) {
        const d = new Date(iso);
        if (isNaN(d)) return '?';
        const p = (n) => String(n).padStart(2, '0');
        return `${formatarDataCurta(iso)} ${p(d.getHours())}:${p(d.getMinutes())}`;
    }
    // Última coleta de um termo em qualquer período (pra exibição).
    function ultimaColetaDoTermo(termo) {
        const prefixo = chaveCacheColeta(termo, '').replace(/\|$/, '|');
        const entradas = Object.entries(obterCacheColeta())
            .filter(([k]) => k.startsWith(prefixo)).map(([, v]) => v)
            .sort((a, b) => Date.parse(b.ultimaColeta) - Date.parse(a.ultimaColeta));
        return entradas[0] || null;
    }
    // Registra cache ao fim de coleta completa (fim da lista ou divisor).
    // Coleta cortada por limite/tempo/manual não marca cobertura.
    function registrarCacheSeCompleta(motivo) {
        if (motivo !== 'fim da lista' && motivo !== 'chegou no divisor de distância') return;
        if (!paginaEhBuscaVendidos()) return;
        const fila = obterFilaColeta();
        const params = parametrosBuscaVendidos(window.location.href);
        const termo = fila ? fila.termos[fila.indice] : (params && params.query);
        const dias = fila ? fila.dias : parseInt(params && params.dias, 10);
        const diasBuscaUsado = fila ? (fila.diasBuscaAtual || fila.dias) : dias;
        if (termo && dias) registrarCacheColeta(termo, dias, diasBuscaUsado, coletaVendidos.vistos);
    }
    // ---- Fila de termos da coleta de vendidos (v0.56.0) ----
    // Pedro precisava refazer a busca na mão pra cada termo. A fila roda a
    // sequência sozinha: abre a busca de vendidos do termo, coleta rolando
    // até o fim/limite, navega pro próximo e repete. Estado persistido em GM
    // pra sobreviver à navegação entre termos; dedup é o banco unificado
    // (mesmo anúncio em vários termos conta uma vez, só atualiza).
    const TERMOS_COLETA_PADRAO = ['eletronicos', 'celular', 'iphone', 'samsung',
        'xiaomi', 'redmi', 'poco', 'moto g', 'motorola'];
    const FILA_LIMITES = {
        maxTermos: 20,
        tempoTotalMaxMs: 90 * 60 * 1000,  // teto da fila inteira (com as pausas)
        validadeMs: 2 * 60 * 60 * 1000,   // fila esquecida expira
        pausaEntreTermosMinMs: 45000,     // respiro entre termos: a sessão web
        pausaEntreTermosMaxMs: 75000      // foi limitada em 20/12 após a coleta
    };
    function obterTermosColeta() {
        const salvos = GM_getValue(CHAVE_TERMOS_COLETA, null);
        return Array.isArray(salvos) && salvos.length ? salvos : [...TERMOS_COLETA_PADRAO];
    }
    function analisarTermosColeta(texto) {
        return [...new Set(String(texto || '').split(/[\n;]+/).map(t => t.trim()).filter(Boolean))]
            .slice(0, FILA_LIMITES.maxTermos);
    }
    function obterFilaColeta() {
        const fila = GM_getValue(CHAVE_FILA_COLETA, null);
        if (!fila || !Array.isArray(fila.termos) || !fila.termos.length) return null;
        if (Date.now() - (fila.inicio || 0) > FILA_LIMITES.validadeMs) {
            GM_setValue(CHAVE_FILA_COLETA, null);
            return null;
        }
        return fila;
    }
    function salvarFilaColeta(fila) { GM_setValue(CHAVE_FILA_COLETA, fila); }
    function textoProgressoFila(fila) {
        if (!fila) return '';
        const termo = fila.termos[fila.indice] || '';
        const total = (fila.totalVistos || 0) + (coletaVendidos.rodando ? coletaVendidos.vistos : 0);
        let texto = `Fila de termos: termo ${Math.min(fila.indice + 1, fila.termos.length)}/${fila.termos.length}: ${termo}` +
            ` — ${coletaVendidos.vistos} coletados nesta busca · ${total} no total da fila`;
        if (fila.avisos && fila.avisos.length) texto += '\n' + fila.avisos.join('\n');
        return texto;
    }
    // Avança o índice pulando termos já cobertos pelo cache (com aviso) e
    // devolve o plano do próximo termo a coletar, ou null se acabou.
    function avancarFilaAteTermoColeta(fila) {
        fila.avisos = fila.avisos || [];
        while (fila.indice < fila.termos.length) {
            const termo = fila.termos[fila.indice];
            const plano = planejarColetaTermo(termo, fila.dias, fila.forcar);
            if (plano.pular) {
                fila.avisos.push(`⏭ ${termo} pulado: ${plano.motivo}.`);
                fila.indice++;
                continue;
            }
            fila.diasBuscaAtual = plano.diasBusca;
            if (plano.delta) fila.avisos.push(`↻ ${termo}: coletando só o ${plano.motivo}.`);
            return plano;
        }
        return null;
    }
    function iniciarOuPararFilaColeta(textoTermos, dias, forcar) {
        const filaAtual = obterFilaColeta();
        if (filaAtual) {
            // Parar interrompe a fila inteira, não só o termo atual.
            if (coletaVendidos.rodando) { pararColetaVendidos('parada manual'); return; }
            salvarFilaColeta(null);
            coletaVendidos.filaResumo = 'Fila de termos parada.';
            notificar('Fila de termos parada.', 'info', { chave: 'coleta' });
            atualizarProgressoColeta();
            renderizarConteudoJanela();
            return;
        }
        const termos = analisarTermosColeta(textoTermos);
        if (!termos.length) {
            const el = document.getElementById('coleta-progresso');
            if (el) el.textContent = '⚠️ Informe ao menos um termo pra fila (um por linha).';
            notificar('Informe ao menos um termo pra fila de coleta (um por linha).', 'erro');
            return;
        }
        GM_setValue(CHAVE_TERMOS_COLETA, termos);
        const fila = {
            termos, indice: 0, dias: dias === 7 ? 7 : 30, forcar: !!forcar,
            totalVistos: 0, totalNovos: 0, totalAtualizados: 0,
            inicio: Date.now(), iniciadoIndice: -1, avisos: []
        };
        coletaVendidos.filaResumo = '';
        // Cache: pula termos já cobertos antes mesmo de navegar.
        if (!avancarFilaAteTermoColeta(fila)) {
            salvarFilaColeta(null);
            coletaVendidos.filaResumo = 'Fila: todos os termos já estão cobertos pelo cache de coleta — nada a recoletar. ' +
                'Marque "forçar recoletar tudo" se quiser repetir.\n' + fila.avisos.join('\n');
            notificar('Fila de coleta: todos os termos já cobertos pelo cache — nada a recoletar.', 'info', { chave: 'coleta' });
            atualizarProgressoColeta();
            renderizarConteudoJanela();
            return;
        }
        salvarFilaColeta(fila);
        notificar(`Fila de coleta iniciada: ${fila.termos.length} termo(s), ${fila.dias} dias.`, 'progresso', { chave: 'coleta' });
        const urlAlvo = montarUrlBuscaVendidos(fila.diasBuscaAtual, fila.termos[fila.indice]);
        if (mesmaBuscaVendidos(urlAlvo, window.location.href) && paginaEhBuscaMarketplace()) {
            atualizarProgressoColeta();
            verificarFilaColeta();
        } else {
            window.location.href = urlAlvo;
        }
    }
    let filaInicioAgendado = false;
    function verificarFilaColeta() {
        const fila = obterFilaColeta();
        if (!fila || coletaVendidos.rodando || filaInicioAgendado) return;
        if (!paginaEhBuscaVendidos() || !paginaEhBuscaMarketplace()) return;
        const urlEsperada = montarUrlBuscaVendidos(fila.diasBuscaAtual || fila.dias, fila.termos[fila.indice]);
        if (!mesmaBuscaVendidos(urlEsperada, window.location.href)) return;
        if (fila.iniciadoIndice === fila.indice) return; // já rodou este termo
        fila.iniciadoIndice = fila.indice;
        salvarFilaColeta(fila);
        filaInicioAgendado = true;
        setTimeout(() => {
            filaInicioAgendado = false;
            if (!coletaVendidos.rodando && obterFilaColeta() && paginaEhBuscaMarketplace()) {
                alternarColetaVendidos();
            }
        }, 1500);
    }
    // Chamado ao fim de cada coleta: avança a fila ou encerra.
    function aoPararColetaFila(motivo) {
        const fila = obterFilaColeta();
        if (!fila) return;
        if (motivo === 'parada manual' || motivo === 'saiu da busca' || motivo === 'busca vazia (possível limitação da sessão)') {
            salvarFilaColeta(null);
            coletaVendidos.filaResumo =
                `Fila de termos interrompida no termo ${fila.indice + 1}/${fila.termos.length} (${fila.termos[fila.indice]}): ` +
                `${(fila.totalVistos || 0) + coletaVendidos.vistos} coletados no total.`;
            return;
        }
        fila.totalVistos = (fila.totalVistos || 0) + coletaVendidos.vistos;
        fila.totalNovos = (fila.totalNovos || 0) + coletaVendidos.novos;
        fila.totalAtualizados = (fila.totalAtualizados || 0) + coletaVendidos.atualizados;
        fila.indice++;
        const estourouTempo = Date.now() - fila.inicio > FILA_LIMITES.tempoTotalMaxMs;
        // Cache: próximos termos já cobertos são pulados com aviso.
        const plano = estourouTempo ? null : avancarFilaAteTermoColeta(fila);
        if (!plano) {
            salvarFilaColeta(null);
            coletaVendidos.filaResumo =
                `Fila de termos ${estourouTempo ? 'parada no limite de 60 min' : 'concluída'}: ` +
                `${fila.totalVistos} coletados (${fila.totalNovos} novos, ${fila.totalAtualizados} já estavam no banco).` +
                (fila.avisos && fila.avisos.length ? '\n' + fila.avisos.join('\n') : '');
            return;
        }
        salvarFilaColeta(fila);
        const urlProxima = montarUrlBuscaVendidos(fila.diasBuscaAtual, fila.termos[fila.indice]);
        // Pausa real entre termos (45–75s, sorteada): navegar de termo em
        // termo sem respiro foi o padrão da coleta que limitou a sessão web
        // em 20/12. Parar a fila durante a pausa cancela a navegação.
        const pausaMs = FILA_LIMITES.pausaEntreTermosMinMs +
            Math.floor(Math.random() * (FILA_LIMITES.pausaEntreTermosMaxMs - FILA_LIMITES.pausaEntreTermosMinMs));
        fila.avisos = [...(fila.avisos || []), `⏸ Pausa de ${Math.round(pausaMs / 1000)}s antes do próximo termo (${fila.termos[fila.indice]}) — ritmo leve pra não limitar a sessão.`];
        salvarFilaColeta(fila);
        setTimeout(() => {
            if (obterFilaColeta()) window.location.href = urlProxima;
        }, pausaMs);
    }
    // Alvo de rolagem: o Marketplace pode rolar a janela ou um container
    // interno (layout Comet). Sobe a partir de um card procurando ancestral
    // rolável; sem nenhum, rola a janela.
    function obterAlvoScrollColeta() {
        const card = document.querySelector('a[href*="/marketplace/item/"]');
        let el = card ? card.parentElement : null;
        while (el && el !== document.body && el !== document.documentElement) {
            const estilo = window.getComputedStyle(el);
            if ((estilo.overflowY === 'auto' || estilo.overflowY === 'scroll') &&
                el.scrollHeight > el.clientHeight + 50) return el;
            el = el.parentElement;
        }
        return null; // null = janela
    }
    function rolarColeta(alvo, px) {
        if (alvo) alvo.scrollBy(0, px); else window.scrollBy(0, px);
    }
    function metricasScrollColeta(alvo) {
        if (alvo) return { altura: alvo.scrollHeight, topo: alvo.scrollTop, fundo: alvo.getBoundingClientRect().bottom };
        const se = document.scrollingElement || document.documentElement;
        return { altura: se.scrollHeight, topo: se.scrollTop, fundo: window.innerHeight };
    }
    function enfileirarCards(raiz) {
        if (!raiz || raiz.nodeType !== 1) return;
        if (dentroDoPainelHelper(raiz)) return;
        if (raiz.matches && raiz.matches('a[href*="/marketplace/item/"]')) coletaVendidos.fila.push(raiz);
        if (raiz.querySelectorAll) {
            linksAnuncio(raiz).forEach(c => {
                if (!dentroDoPainelHelper(c)) coletaVendidos.fila.push(c);
            });
        }
        // Divisor de distância: só procura dentro do nó novo, nunca no documento todo.
        if (!coletaVendidos.divisor && raiz.textContent &&
            raiz.textContent.includes('Resultados um pouco mais distantes do que você selecionou')) {
            const cand = Array.from(raiz.querySelectorAll ? raiz.querySelectorAll('span, div') : [])
                .find(el => el.children.length === 0 && el.textContent.trim() === 'Resultados um pouco mais distantes do que você selecionou');
            if (cand) coletaVendidos.divisor = cand;
        }
    }
    function agendarProcessamentoColeta() {
        if (!coletaVendidos.rodando || coletaVendidos.processandoAgendado) return;
        coletaVendidos.processandoAgendado = true;
        setTimeout(() => {
            coletaVendidos.processandoAgendado = false;
            processarFilaColeta();
        }, COLETA_LIMITES.debounceMs);
    }
    function processarFilaColeta() {
        return executarModulo('coleta', 'coleta de vendidos', processarFilaColetaInterna, {
            aoDesligar: () => { try { pararColetaVendidos('módulo de coleta desligado por erros repetidos'); } catch (_) {} }
        });
    }
    function processarFilaColetaInterna() {
        if (!coletaVendidos.rodando) return;
        const inicioFatia = performance.now();
        let nestaFatia = 0;
        while (coletaVendidos.fila.length && nestaFatia < COLETA_LIMITES.fatiaCards &&
               (performance.now() - inicioFatia) < COLETA_LIMITES.fatiaMs) {
            const card = coletaVendidos.fila.shift();
            nestaFatia++;
            if (!card.isConnected) continue;
            coletaVendidos.examinados++;
            if (coletaVendidos.examinados > COLETA_LIMITES.maxCardsExaminados) {
                pararColetaVendidos(`limite de ${COLETA_LIMITES.maxCardsExaminados} cards examinados`);
                return;
            }
            if (coletaVendidos.divisor &&
                (card.compareDocumentPosition(coletaVendidos.divisor) & Node.DOCUMENT_POSITION_PRECEDING)) continue;
            // innerText: é ele que separa selo/preço/título/cidade em linhas;
            // textContent cola tudo sem quebra e o título vira "Sem título".
            // O custo de layout fica contido pelas fatias (60 cards/8ms).
            const linhas = (card.innerText || card.textContent || '').split('\n').map(l => l.trim()).filter(Boolean);
            const selo = linhas.find(l => /^(vendido|pendente|reservado)$/i.test(l));
            // Na busca de vendidos (availability=out of stock) a página toda é fora
            // de estoque: sem selo também é vendido. Fora dela, só com selo.
            const status = selo ? selo.toLowerCase()
                : (coletaVendidos.buscaVendidos ? 'vendido' : null);
            if (!status) continue;
            const url = cleanAdUrl(card.href);
            if (!url || coletaVendidos.urlsNestaColeta.has(url)) continue;
            coletaVendidos.urlsNestaColeta.add(url);
            const idxPreco = linhas.findIndex(l => l.includes('R$') || l.toLowerCase().includes('grátis'));
            const preco = idxPreco >= 0 ? formatarETratarPreco(linhas[idxPreco]) : extrairPrecoCard(card, linhas.join('\n'));
            // v0.56.0: cidade só no padrão "Cidade, UF"; título pode ter
            // vírgula; card colado numa linha só é descolado no fallback.
            const { titulo, cidade } = analisarLinhasCard(linhas);
            const img = imagemDoCard(card, card);
            const novo = registrarColetadoEmMemoria(url, {
                titulo, preco, cidade, status, imagem: img ? img.src : '',
                query: obterQueryAtualDaUrl()
            });
            coletaVendidos.vistos++;
            if (novo) coletaVendidos.novos++; else coletaVendidos.atualizados++;
            if (coletaVendidos.vistos >= COLETA_LIMITES.maxVendidos) {
                pararColetaVendidos(`limite de ${COLETA_LIMITES.maxVendidos} vendidos coletados`);
                return;
            }
        }
        gravarColetaSePreciso();
        atualizarProgressoColeta();
        if (coletaVendidos.fila.length) {
            // Cede a thread principal entre fatias: botão Parar continua clicável.
            coletaVendidos.processandoAgendado = true;
            setTimeout(() => {
                coletaVendidos.processandoAgendado = false;
                processarFilaColeta();
            }, 30);
        }
    }
    // Registra só em memória; a gravação é em lote (gravarColetaSePreciso/flush).
    function registrarColetadoEmMemoria(url, dados) {
        const banco = coletaVendidos.bancoMemoria;
        const jaExistia = !!banco.itens[url];
        mesclarRegistroBanco(banco, url, { ...dados, origens: ['coletado'] });
        if (dados.status === 'vendido') {
            [coletaVendidos.notasMemoria, coletaVendidos.ocultosMemoria].forEach(dict => {
                if (dict && dict[url] && !dict[url].vendido) {
                    dict[url].vendido = true; dict[url].indisponivel = true;
                    dict[url].historico = [...(dict[url].historico || []), `[${dataFormatada()}] Marcado como VENDIDO (coleta)`];
                }
            });
        }
        coletaVendidos.pendentesGravar++;
        return !jaExistia;
    }
    function flushColeta() {
        if (!coletaVendidos.bancoMemoria) return;
        salvarBanco(coletaVendidos.bancoMemoria);
        // v0.57.41: dicionário em memória de antes de um mover não
        // desfaz status/observação/grupo atuais da casa nem ressuscita
        // oculto que voltou pra casa (e vice-versa). Só o vendido/
        // indisponível da coleta entra por cima do registro atual.
        if (coletaVendidos.notasMemoria) {
            const notasAtuais = obterNotas();
            Object.entries(coletaVendidos.notasMemoria).forEach(([url, memoria]) => {
                if (notasAtuais[url] && memoria.vendido && !notasAtuais[url].vendido) {
                    notasAtuais[url].vendido = true;
                    notasAtuais[url].indisponivel = true;
                    notasAtuais[url].historico = [...new Set([
                        ...(notasAtuais[url].historico || []), ...(memoria.historico || [])])];
                }
            });
            GM_setValue(CHAVE_NOTAS, notasAtuais);
        }
        if (coletaVendidos.ocultosMemoria) {
            const ocultosAtuais = obterOcultos();
            const notasAtuais = obterNotas();
            Object.entries(coletaVendidos.ocultosMemoria).forEach(([url, memoria]) => {
                if (notasAtuais[url]) return; // voltou pra casa durante a coleta
                if (ocultosAtuais[url] && memoria.vendido && !ocultosAtuais[url].vendido) {
                    ocultosAtuais[url].vendido = true;
                    ocultosAtuais[url].indisponivel = true;
                    ocultosAtuais[url].historico = [...new Set([
                        ...(ocultosAtuais[url].historico || []), ...(memoria.historico || [])])];
                }
            });
            GM_setValue(CHAVE_OCULTOS, ocultosAtuais);
        }
        coletaVendidos.pendentesGravar = 0;
        coletaVendidos.ultimoFlush = Date.now();
    }
    function gravarColetaSePreciso() {
        if (!coletaVendidos.pendentesGravar) return;
        if (coletaVendidos.pendentesGravar >= COLETA_LIMITES.gravarACadaItens ||
            Date.now() - coletaVendidos.ultimoFlush >= COLETA_LIMITES.gravarACadaMs) flushColeta();
    }
    function atualizarProgressoColeta() {
        const fila = obterFilaColeta();
        const el = document.getElementById('coleta-progresso');
        if (el) {
            let texto = coletaVendidos.rodando
                ? `Coletando… ${coletaVendidos.vistos} vendidos (${coletaVendidos.novos} novos, ${coletaVendidos.atualizados} atualizados) · ${coletaVendidos.examinados} cards examinados`
                : `Coleta parada${coletaVendidos.motivoParada ? ' (' + coletaVendidos.motivoParada + ')' : ''}: ${coletaVendidos.vistos} vendidos (${coletaVendidos.novos} novos, ${coletaVendidos.atualizados} atualizados)`;
            if (fila) texto += `\n${textoProgressoFila(fila)}`;
            else if (coletaVendidos.filaResumo) texto += `\n${coletaVendidos.filaResumo}`;
            if (el.textContent !== texto) el.textContent = texto;
        }
        if (coletaVendidos.rodando) {
            notificar(`Coletando vendidos… ${coletaVendidos.vistos} (${coletaVendidos.novos} novos, ${coletaVendidos.atualizados} atualizados) · ${coletaVendidos.examinados} cards`,
                'progresso', { chave: 'coleta' });
        }
        const btn = document.getElementById('btn-coletar-vendidos');
        if (btn) {
            const rotulo = coletaVendidos.rodando
                ? (fila ? '⏹ Parar coleta (fila inteira)' : '⏹ Parar coleta')
                : '🕷️ Coletar vendidos da busca';
            if (btn.textContent !== rotulo) btn.textContent = rotulo;
        }
        const btnFila = document.getElementById('btn-fila-coleta');
        if (btnFila) {
            const rotulo = fila ? '⏹ Parar fila de termos' : '▶ Coletar todos os termos';
            if (btnFila.textContent !== rotulo) btnFila.textContent = rotulo;
        }
    }
    function alternarColetaVendidos() {
        if (coletaVendidos.rodando) { pararColetaVendidos('parada manual'); return; }
        if (!paginaEhBuscaMarketplace()) {
            const el = document.getElementById('coleta-progresso');
            if (el) el.textContent = '⚠️ Abra uma busca/listagem do Marketplace pra coletar — nesta página (item aberto ou outra) a coleta não roda.';
            return;
        }
        sincronizarBanco({ forcar: true });
        coletaVendidos.rodando = true;
        coletaVendidos.vistos = 0; coletaVendidos.novos = 0; coletaVendidos.atualizados = 0;
        coletaVendidos.examinados = 0; coletaVendidos.fila = [];
        coletaVendidos.urlsNestaColeta = new Set();
        coletaVendidos.bancoMemoria = obterBanco();
        coletaVendidos.notasMemoria = obterNotas();
        coletaVendidos.ocultosMemoria = obterOcultos();
        coletaVendidos.pendentesGravar = 0;
        coletaVendidos.ultimoFlush = Date.now();
        coletaVendidos.inicio = Date.now();
        coletaVendidos.divisor = null;
        coletaVendidos.motivoParada = '';
        coletaVendidos.buscaVendidos = paginaEhBuscaVendidos();
        notificar('Coleta de vendidos iniciada…', 'progresso', { chave: 'coleta' });
        // Cards já na tela entram na fila uma vez; depois só nós adicionados.
        enfileirarCards(document.body);
        coletaVendidos.observer = new MutationObserver((mutacoes) => {
            if (!coletaVendidos.rodando) return;
            let enfileirou = false;
            for (const m of mutacoes) {
                if (dentroDoPainelHelper(m.target)) continue;
                m.addedNodes.forEach(no => { enfileirarCards(no); enfileirou = true; });
            }
            if (enfileirou) agendarProcessamentoColeta();
        });
        coletaVendidos.observer.observe(document.body, { childList: true, subtree: true });
        agendarProcessamentoColeta();
        // Alvo de rolagem detectado a cada ciclo (o layout pode trocar o
        // container): container interno rolável ou a janela.
        let ultimaAltura = 0, ultimoTopo = -1, paradas = 0;
        coletaVendidos.timer = setInterval(() => {
            if (!coletaVendidos.rodando) return;
            if (Date.now() - coletaVendidos.inicio > COLETA_LIMITES.tempoMaxMs) {
                pararColetaVendidos('tempo máximo de 5 min'); return;
            }
            if (!paginaEhBuscaMarketplace()) { pararColetaVendidos('saiu da busca'); return; }
            // Feed vazio ("Não há produtos em sua área") com zero cards após
            // alguns ciclos = cara de limitação da sessão web (20/12, celular
            // normal). Para tudo em vez de avançar a fila martelando termos.
            if (coletaVendidos.examinados === 0 && Date.now() - coletaVendidos.inicio > 12000 &&
                /não há produtos|nenhum produto|no products/i.test(document.body ? document.body.innerText.slice(0, 4000) : '')) {
                pararColetaVendidos('busca vazia (possível limitação da sessão)'); return;
            }
            const alvo = obterAlvoScrollColeta();
            const antes = metricasScrollColeta(alvo);
            if (coletaVendidos.divisor && coletaVendidos.divisor.isConnected &&
                coletaVendidos.divisor.getBoundingClientRect().top < antes.fundo) {
                pararColetaVendidos('chegou no divisor de distância'); return;
            }
            rolarColeta(alvo, 800);
            const depois = metricasScrollColeta(alvo);
            // Fim da lista: nem a altura cresce (sem cards novos) nem a
            // posição avança (já está no fundo) por 4 ciclos seguidos.
            if (depois.altura === ultimaAltura && depois.topo === ultimoTopo) {
                if (++paradas >= 4) { pararColetaVendidos('fim da lista'); return; }
            } else paradas = 0;
            ultimaAltura = depois.altura;
            ultimoTopo = depois.topo;
            gravarColetaSePreciso();
        }, COLETA_LIMITES.scrollMs);
        atualizarProgressoColeta();
    }
    function pararColetaVendidos(motivo) {
        if (!coletaVendidos.rodando && !coletaVendidos.bancoMemoria) return;
        coletaVendidos.rodando = false;
        coletaVendidos.motivoParada = motivo || '';
        if (coletaVendidos.timer) clearInterval(coletaVendidos.timer);
        if (coletaVendidos.observer) coletaVendidos.observer.disconnect();
        coletaVendidos.timer = null; coletaVendidos.observer = null;
        coletaVendidos.fila = [];
        flushColeta();
        coletaVendidos.bancoMemoria = null;
        coletaVendidos.notasMemoria = null;
        coletaVendidos.ocultosMemoria = null;
        // Cache de coleta: coleta completa marca cobertura do termo.
        registrarCacheSeCompleta(coletaVendidos.motivoParada);
        // Fila de termos: avança pro próximo termo ou encerra/interrompe.
        aoPararColetaFila(coletaVendidos.motivoParada);
        if (obterFilaColeta()) {
            notificar(`Termo coletado: ${coletaVendidos.vistos} vendidos. Pausa antes do próximo termo da fila…`,
                'progresso', { chave: 'coleta' });
        } else if (coletaVendidos.filaResumo) {
            notificar(coletaVendidos.filaResumo.split('\n')[0],
                /interrompida|parada/.test(coletaVendidos.filaResumo) ? 'info' : 'sucesso',
                { chave: 'coleta' });
        } else {
            notificar(`Coleta encerrada (${coletaVendidos.motivoParada || 'fim'}): ${coletaVendidos.vistos} vendidos (${coletaVendidos.novos} novos, ${coletaVendidos.atualizados} atualizados).`,
                coletaVendidos.motivoParada === 'parada manual' ? 'info' : 'sucesso',
                { chave: 'coleta' });
        }
        atualizarProgressoColeta();
        renderizarConteudoJanela();
        // v0.57.7: estado final da coleta vai pro app da barra lateral.
        try { agendarSyncSalvos('coleta'); } catch (e) { /* sync é acessório */ }
    }
    let periodoVendidosDias = 30; // padrão alinhado à busca de vendidos (30 dias); 7 só se ele trocar
    function renderizarSubAbaVendidos(conteudo) {
        const itens = itensVendidosBanco(periodoVendidosDias);
        const resumo = resumoVendidos(itens);
        const btnEstilo = 'background: #7c3aed; color: #fff; border: none; padding: 7px; font-size: 11px; font-weight: bold; border-radius: 6px; cursor: pointer;';
        const btnSecundario = 'background: #3a3b3c; color: #e4e6eb; border: 1px solid #4c1d95; padding: 7px; font-size: 11px; font-weight: bold; border-radius: 6px; cursor: pointer;';
        conteudo.innerHTML = `
            <div style="background: #1c1e21; border: 1px solid #3e4042; border-radius: 4px; padding: 6px; margin-bottom: 6px;">
                <div style="font-size: 11px; color: #e4e6eb; margin-bottom: 4px;"><b>🔎 Busca de vendidos</b> <span style="color:#b0b3b8;">(Fortaleza · Eletrônicos · fora de estoque)</span></div>
                <div style="display: flex; gap: 4px; margin-bottom: 4px;">
                    <input id="input-termo-vendidos" type="text" placeholder="Termo (vazio = Eletrônicos)" style="flex: 2; background: #3a3b3c; border: 1px solid #3e4042; border-radius: 4px; color: #fff; font-size: 11px; padding: 5px;">
                    <select id="sel-dias-busca-vendidos" style="flex: 1; background: #3a3b3c; border: 1px solid #3e4042; border-radius: 4px; color: #fff; font-size: 11px; padding: 5px;">
                        <option value="7">7 dias</option>
                        <option value="30" selected>30 dias</option>
                    </select>
                </div>
                <button id="btn-abrir-busca-vendidos" style="${btnSecundario} width: 100%;">🔎 Abrir busca e coletar vendidos</button>
                <div style="font-size: 10px; color: #b0b3b8; margin: 6px 0 2px;">Fila de termos (um por linha) — roda um por um sozinha, no período escolhido acima:</div>
                <textarea id="textarea-termos-coleta" rows="4" style="width: 100%; box-sizing: border-box; background: #3a3b3c; border: 1px solid #3e4042; border-radius: 4px; color: #fff; font-size: 11px; padding: 5px; resize: vertical; font-family: inherit;">${esc(obterTermosColeta().join('\n'))}</textarea>
                <button id="btn-fila-coleta" style="${btnEstilo} width: 100%; background: #7c3aed; margin-top: 4px;">▶ Coletar todos os termos</button>
                <label style="display: flex; align-items: center; gap: 4px; font-size: 10px; color: #b0b3b8; margin-top: 4px; cursor: pointer;">
                    <input type="checkbox" id="chk-forcar-recoleta" ${GM_getValue('fb_mp_forcar_recoleta_v1', false) ? 'checked' : ''}>
                    Forçar recoletar tudo (ignora o cache de dias já coletados)
                </label>
                <div style="font-size: 10px; color: #b0b3b8; margin-top: 4px; white-space: pre-line;">${esc(obterTermosColeta().map(t => {
                    const u = ultimaColetaDoTermo(t);
                    return u ? `${t}: última coleta ${formatarDataHoraCurta(u.ultimaColeta)} · cobre ${formatarDataCurta(u.coberturaInicio)}–${formatarDataCurta(u.coberturaFim)} (${u.dias} dias)`
                        : `${t}: nunca coletado`;
                }).join('\n'))}</div>
                <label style="display: flex; align-items: center; gap: 4px; font-size: 10px; color: #b0b3b8; margin-top: 4px; cursor: pointer;">
                    <input type="checkbox" id="chk-coleta-automatica" ${GM_getValue('fb_mp_coleta_automatica_v1', false) ? 'checked' : ''}>
                    Coletar também ao abrir a busca de vendidos manualmente (pela URL)
                </label>
            </div>
            <button id="btn-coletar-vendidos" style="${btnSecundario} width: 100%;">🕷️ Coletar vendidos da busca</button>
            <div id="coleta-progresso" style="font-size: 10px; color: #b0b3b8; margin: 4px 0; white-space: pre-line;">Roda na busca aberta, rola sozinho e para no divisor de distância. Na busca de vendidos (fora de estoque) todo card conta; fora dela, só card com selo Vendido/Pendente/Reservado.</div>
            <button id="btn-verificar-nao-identificados" style="${btnSecundario} width: 100%;">🔎 Verificar não identificados (${itens.filter(r => registroSemModelo(r) && !r.verificadoEm).length})</button>
            <label style="display: flex; align-items: center; gap: 4px; font-size: 10px; color: #b0b3b8; margin-top: 4px; cursor: pointer;">
                <input type="checkbox" id="chk-reverificar-nao-identificados">
                Reverificar também os já verificados
            </label>
            <div id="verificacao-progresso" style="font-size: 10px; color: #b0b3b8; margin: 4px 0; white-space: pre-line;">${esc(verificacaoNaoIdentificados.resumo || 'Busca a descrição dos vendidos sem modelo (título genérico) e reclassifica pelo título + descrição. Um por vez, com pausa, sem repetir os já verificados.')}</div>
            <div style="display: flex; gap: 4px; margin-bottom: 6px;">
                <select id="sel-periodo-vendidos" style="flex: 1; background: #3a3b3c; border: 1px solid #3e4042; border-radius: 4px; color: #fff; font-size: 11px; padding: 5px;">
                    <option value="7" ${periodoVendidosDias === 7 ? 'selected' : ''}>Últimos 7 dias</option>
                    <option value="30" ${periodoVendidosDias === 30 ? 'selected' : ''}>Últimos 30 dias</option>
                    <option value="0" ${periodoVendidosDias === 0 ? 'selected' : ''}>Todo o período</option>
                </select>
                <button id="btn-exportar-vendidos-tsv" style="${btnSecundario} flex: 1;">⬇ Vendidos TSV/Excel</button>
                <button id="btn-importar-banco" style="${btnSecundario} flex: 1;">⬆ Importar banco</button>
                <button id="btn-copiar-vendidos-ia" style="${btnEstilo} flex: 1;">🤖 Copiar pra IA contar</button>
                <input type="file" id="input-importar-banco" accept=".json,application/json" style="display: none;">
            </div>
            <div style="background: #1c1e21; border: 1px solid #3e4042; border-radius: 4px; padding: 6px; font-size: 11px; color: #e4e6eb; margin-bottom: 6px;">
                <b>📊 Vendidos por marca/modelo (${itens.length})</b>
                ${resumo.celulares.length ? resumo.celulares.map(([k, v]) => `<div>${v}x&nbsp; ${esc(k)}</div>`).join('') : '<div style="color:#b0b3b8;">Nada vendido no período ainda — rode a coleta numa busca.</div>'}
                ${resumo.outros.length ? `<div style="color:#b0b3b8; margin-top:4px;">Não-celulares: ${resumo.outros.map(([k, v]) => `${v}x ${esc(k)}`).join(' · ')}</div>` : ''}
            </div>
            <div id="lista-vendidos-banco" style="display: flex; flex-direction: column; gap: 6px;"></div>
        `;
        document.getElementById('btn-coletar-vendidos').onclick = alternarColetaVendidos;
        document.getElementById('btn-verificar-nao-identificados').onclick = () => executarModulo('verificacao', 'verificação de não identificados', alternarVerificacaoNaoIdentificados);
        atualizarProgressoVerificacao();
        document.getElementById('btn-abrir-busca-vendidos').onclick = () => {
            const dias = parseInt(document.getElementById('sel-dias-busca-vendidos').value, 10);
            const termo = document.getElementById('input-termo-vendidos').value.trim() || 'Eletrônicos';
            // Cache de coleta: janela coberta e recente pula; senão só o delta.
            const forcar = document.getElementById('chk-forcar-recoleta').checked;
            const plano = planejarColetaTermo(termo, dias, forcar);
            if (plano.pular) {
                const el = document.getElementById('coleta-progresso');
                if (el) el.textContent = `⏭ ${termo} pulado: ${plano.motivo}. Marque "forçar recoletar tudo" pra repetir.`;
                notificar(`Coleta de "${termo}" pulada: ${plano.motivo}.`, 'info', { chave: 'coleta' });
                return;
            }
            if (plano.delta) {
                const el = document.getElementById('coleta-progresso');
                if (el) el.textContent = `↻ ${termo}: coletando só o ${plano.motivo}.`;
            }
            const urlAlvo = montarUrlBuscaVendidos(plano.diasBusca, termo);
            // Já está na mesma busca de vendidos: coleta na hora, sem recarregar.
            if (mesmaBuscaVendidos(urlAlvo, window.location.href) && paginaEhBuscaMarketplace()) {
                if (!coletaVendidos.rodando) alternarColetaVendidos();
                return;
            }
            // Intenção explícita do clique: ao cair na busca, coleta rolando
            // sozinha, sem depender do checkbox de coleta automática.
            registrarIntencaoColeta(urlAlvo);
            window.location.href = urlAlvo;
        };
        document.getElementById('chk-coleta-automatica').onchange = (e) => {
            GM_setValue('fb_mp_coleta_automatica_v1', !!e.target.checked);
        };
        const textareaTermos = document.getElementById('textarea-termos-coleta');
        textareaTermos.onchange = () => {
            const termos = analisarTermosColeta(textareaTermos.value);
            if (termos.length) GM_setValue(CHAVE_TERMOS_COLETA, termos);
        };
        const chkForcar = document.getElementById('chk-forcar-recoleta');
        chkForcar.onchange = () => GM_setValue('fb_mp_forcar_recoleta_v1', !!chkForcar.checked);
        document.getElementById('btn-fila-coleta').onclick = () => {
            const dias = parseInt(document.getElementById('sel-dias-busca-vendidos').value, 10);
            iniciarOuPararFilaColeta(textareaTermos.value, dias, chkForcar.checked);
        };
        atualizarProgressoColeta();
        document.getElementById('sel-periodo-vendidos').onchange = (e) => { periodoVendidosDias = parseInt(e.target.value, 10); renderizarConteudoJanela(); };
        document.getElementById('btn-exportar-vendidos-tsv').onclick = () => {
            const n = exportarVendidosTsv(periodoVendidosDias);
            mostrarToast(`TSV de vendidos pronto: ${n} itens. Abre direto no Excel/Planilhas.`);
        };
        document.getElementById('btn-copiar-vendidos-ia').onclick = (e) => {
            const { texto, total } = textoVendidosParaIA(periodoVendidosDias);
            copiarTextoHelper(texto, () => {
                notificar(`${total} vendidos copiados pra IA contar.`, 'sucesso');
                e.target.textContent = `✅ ${total} vendidos copiados`;
                setTimeout(() => { e.target.textContent = '🤖 Copiar pra IA contar'; }, 2500);
            });
        };
        const inputImp = document.getElementById('input-importar-banco');
        document.getElementById('btn-importar-banco').onclick = () => inputImp.click();
        inputImp.onchange = () => {
            const arq = inputImp.files && inputImp.files[0];
            if (!arq) return;
            arq.text().then(txt => {
                try {
                    const n = importarBancoJson(JSON.parse(txt));
                    mostrarToast(`Importação mesclada sem duplicar: ${n} registros processados.`);
                    renderizarConteudoJanela(); processarAnuncios();
                } catch (e) { mostrarToast('Arquivo inválido: ' + e.message); }
            });
        };
        const lista = document.getElementById('lista-vendidos-banco');
        itens.slice(0, 200).forEach(r => {
            const div = document.createElement('div');
            div.style.cssText = 'padding: 6px; background: #242526; border-radius: 4px; border: 1px solid #3e4042; font-size: 11px;';
            div.innerHTML = `
                <span style="background: #e53935; color: #fff; font-size: 9px; padding: 1px 4px; border-radius: 3px; font-weight: bold;">${esc(r.status.toUpperCase())}</span>
                <span style="color: #b0b3b8; font-size: 10px;">${esc(r.marca)} · ${esc((r.origens || []).join('+'))}</span>
                <a href="${esc(r.url)}" target="_blank" rel="noopener" style="color: #a78bfa; text-decoration: none; font-weight: bold; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${esc(r.titulo)}">${esc(r.titulo)}</a>
                <span style="color: #31a24c; font-weight: bold;">${esc(formatarETratarPreco(r.preco))}</span>
                <span style="color: #b0b3b8;">${esc(r.cidade || '')}</span>
                ${r.observacao ? `<div style="color: #e4e6eb;">📝 ${esc(r.observacao)}</div>` : ''}
            `;
            lista.appendChild(div);
        });
    }

    // =====================================================================
    // GRADE: ocultar / restaurar / modo específico
    // =====================================================================
    const cacheColuna = new WeakMap();

    function obterContainerColuna(elemento) {
        if (cacheColuna.has(elemento) && document.contains(cacheColuna.get(elemento))) {
            return cacheColuna.get(elemento);
        }
        let resultado = null;
        let atual = elemento;
        while (atual && atual !== document.body) {
            const pai = atual.parentElement;
            if (pai) {
                const estiloPai = window.getComputedStyle(pai);
                if ((estiloPai.display === 'flex' && estiloPai.flexWrap === 'wrap') || estiloPai.display === 'grid') {
                    resultado = atual;
                    break;
                }
            }
            atual = pai;
        }
        if (!resultado) {
            resultado = elemento.closest('a')?.parentElement?.parentElement || elemento;
        }
        cacheColuna.set(elemento, resultado);
        return resultado;
    }

    const PROPS_COLAPSO = {
        'display': 'none', 'width': '0px', 'height': '0px', 'min-width': '0px', 'min-height': '0px',
        'max-width': '0px', 'max-height': '0px', 'margin': '0px', 'padding': '0px',
        'flex-basis': '0px', 'overflow': 'hidden', 'visibility': 'hidden'
    };

    function colapsarCard(card) {
        if (!card) return;
        if (card.getAttribute('data-tm-oculto') === 'true' && card.style.display === 'none') return;
        card.setAttribute('data-tm-oculto', 'true');
        Object.keys(PROPS_COLAPSO).forEach(p => card.style.setProperty(p, PROPS_COLAPSO[p], 'important'));
    }

    function restaurarCard(card) {
        if (!card) return;
        card.removeAttribute('data-tm-oculto');
        Object.keys(PROPS_COLAPSO).forEach(p => card.style.removeProperty(p));
    }

    function extrairTextoCompletoCard(card) {
        let texto = card.textContent || '';
        card.querySelectorAll('img[alt]').forEach(i => { texto += ' ' + i.alt; });
        return normalizeText(texto);
    }

    // =====================================================================
    // CHECAGEM DE STATUS / PREÇO (requisições HTTP)
    // =====================================================================
    function lerFlagListing(html, adId, chave) {
        if (!adId) return null;
        const posIds = [];
        const idRe = new RegExp(`"${adId}"`, 'g');
        let mi;
        while ((mi = idRe.exec(html)) !== null) posIds.push(mi.index);
        if (!posIds.length) return null;

        const re = new RegExp(`"${chave}"\\s*:\\s*(true|false)`, 'g');
        let melhor = null, melhorDist = Infinity, m;
        while ((m = re.exec(html)) !== null) {
            let d = Infinity;
            for (const p of posIds) {
                const x = Math.abs(p - m.index);
                if (x < d) d = x;
            }
            if (d < melhorDist) { melhorDist = d; melhor = m[1] === 'true'; }
        }
        return melhorDist <= 8000 ? melhor : null;
    }

    function checarStatusItem(url, callback) {
        const adId = extrairAdId(url);
        if (url === extrairUrlAberto()) {
            const raiz = selecionarRaizAnuncio(document);
            const vendidoVivo = detectarVendidoAoVivo();
            if (vendidoVivo || raiz.querySelector('h1')) {
                const dados = extrairDadosPorH1(raiz);
                const precoAtual = extrairPrecoAssertivoDoc(document, '', true);
                callback({
                    indisponivel: vendidoVivo,
                    vendido: vendidoVivo,
                    estado: vendidoVivo ? 'vendido' : 'ativo',
                    novoPreco: precoAtual || ((!vendidoVivo && dados) ? dados.preco : ''),
                    imagem: imagemAoVivo(),
                    titulo: dados ? dados.titulo : ''
                });
                return;
            }
        }

        GM_xmlhttpRequest({
            method: 'GET',
            url: url,
            timeout: 20000,
            headers: { 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' },
            onload: function (response) {
                const status = response.status;
                const finalUrl = response.finalUrl || '';
                if (status === 403 || status === 429 || status >= 500 || /\/(login|checkpoint|recover)/.test(finalUrl)) {
                    callback({ erro: true, bloqueado: status === 403 || status === 429 || /\/(login|checkpoint)/.test(finalUrl), status });
                    return;
                }

                const html = response.responseText || '';
                const doc = new DOMParser().parseFromString(html, 'text/html');
                const metaImg = doc.querySelector('meta[property="og:image"]');
                const metaTit = doc.querySelector('meta[property="og:title"]');
                const imagem = metaImg ? metaImg.content : '';
                const titulo = metaTit ? (metaTit.content || '').split('|')[0].trim() : '';
                const novoPreco = precoParaChecagem(doc, html, adId);

                doc.querySelectorAll('script, style').forEach(e => e.remove());
                const textoPagina = doc.body ? (doc.body.textContent || '').toLowerCase() : '';

                const temParametroIndisponivel = finalUrl.includes('unavailable_product=1');
                const foiRedirecionado = finalUrl.length > 0 && !finalUrl.includes('/marketplace/item/');
                const flagVendido = lerFlagListing(html, adId, 'is_sold');
                const flagEsgotado = lerFlagListing(html, adId, 'is_sold_out');
                const flagAtivo = lerFlagListing(html, adId, 'is_live');

                const vendido = flagVendido === true || flagEsgotado === true;
                const naoAtivo = flagAtivo === false;
                const textoIndisponivel = textoPagina.includes('este conteúdo não está disponível') ||
                                          textoPagina.includes('anúncio indisponível') ||
                                          textoPagina.includes('esta página não está disponível');

                const indisponivel = status === 404 || temParametroIndisponivel || foiRedirecionado ||
                                     vendido || naoAtivo || textoIndisponivel;
                const confirmadoAtivo = !indisponivel && (flagVendido === false || flagAtivo === true);

                if (!indisponivel && !confirmadoAtivo) {
                    callback({ incerto: true, estado: 'nao_confirmado' });
                    return;
                }

                // Estado pro motor (v0.57.27): vendido pelo selo/flag no
                // escopo do item, excluído por unavailable/redirect/texto,
                // ativo só com sinal positivo (flag is_sold=false/is_live).
                const estado = vendido ? 'vendido' : (indisponivel ? 'excluido' : 'ativo');
                callback({ indisponivel, vendido, estado, novoPreco, imagem, titulo });
            },
            onerror: () => callback({ erro: true }),
            ontimeout: () => callback({ erro: true })
        });
    }

    function atualizarItemUnico(url, btnElement, callbackFinal = null, isOculto = false) {
        const dicionario = isOculto === true ? obterOcultos() : obterNotas(); // casa toda (qualquer status) ou ocultos
        if (!dicionario[url]) {
            if (callbackFinal) callbackFinal(false, false, false);
            return;
        }

        if (btnElement) {
            btnElement.innerText = '⏳';
            btnElement.disabled = true;
        }

        checarStatusItem(url, (res) => {
            if (res.erro) {
                if (btnElement) {
                    btnElement.innerText = res.bloqueado ? '⚠️' : '🔄';
                    btnElement.title = res.bloqueado ? 'O Facebook limitou as requisições.' : 'Falha de rede.';
                    btnElement.disabled = false;
                }
                if (callbackFinal) callbackFinal(false, false, true, !!res.bloqueado);
                return;
            }

            if (res.incerto) {
                if (btnElement) {
                    btnElement.innerText = '❓';
                    btnElement.title = 'Não foi possível confirmar o status.';
                    btnElement.disabled = false;
                }
                if (callbackFinal) callbackFinal(false, false, false, false, true,
                    { id: extrairAdId(url), estado: 'nao_confirmado', preco: '' });
                return;
            }

            const dictAtual = isOculto === true ? obterOcultos() : obterNotas();
            let alterouPreco = false;
            let alterouStatus = false;

            if (dictAtual[url]) {
                const n = dictAtual[url];
                if (!n.historico) n.historico = [];

                if (res.titulo && /^Anúncio (sem título|Marketplace)/.test(n.titulo || '')) {
                    n.titulo = res.titulo;
                }
                if (res.imagem && (!n.imagem || urlImagemExpirada(n.imagem))) {
                    n.imagem = res.imagem;
                }

                const precoNovoOk = !!res.novoPreco && !precoSuspeito(n.preco, res.novoPreco);

                if (res.indisponivel) {
                    if (!n.indisponivel) {
                        n.indisponivel = true;
                        n.vendido = !!res.vendido;
                        alterouStatus = true;
                        n.historico.push(`[${dataFormatada()}] ${res.vendido ? 'Marcado como VENDIDO' : 'Anúncio Excluído / Pausado'}`);
                    } else if (res.vendido && !n.vendido) {
                        n.vendido = true;
                        n.historico.push(`[${dataFormatada()}] Atualizado para VENDIDO`);
                    }
                    if (precoNovoOk && res.novoPreco !== n.preco) {
                        const valAnt = parseValorBR(n.preco);
                        const valNovo = parseValorBR(res.novoPreco);
                        if (valAnt && valNovo) {
                            n.statusPreco = valNovo > valAnt ? 'subiu' : (valNovo < valAnt ? 'baixou' : 'igual');
                        }
                        const precoAnt = n.preco || 'sem preço';
                        n.preco = res.novoPreco;
                        alterouPreco = true;
                        n.historico.push(`[${dataFormatada()}] Preço atualizado (Vendido): ${precoAnt} ➔ ${res.novoPreco}`);
                    }
                } else {
                    if (n.indisponivel) {
                        n.indisponivel = false;
                        n.vendido = false;
                        alterouStatus = true;
                        n.historico.push(`[${dataFormatada()}] Anúncio Renovado/Reativado (${res.novoPreco || 'sem preço'})`);
                    }
                    if (precoNovoOk && res.novoPreco !== n.preco) {
                        const valAnt = parseValorBR(n.preco);
                        const valNovo = parseValorBR(res.novoPreco);
                        if (valAnt && valNovo) {
                            n.statusPreco = valNovo > valAnt ? 'subiu' : (valNovo < valAnt ? 'baixou' : 'igual');
                        }
                        const precoAnt = n.preco || 'sem preço';
                        n.preco = res.novoPreco;
                        alterouPreco = true;
                        n.historico.push(`[${dataFormatada()}] Preço mudou: ${precoAnt} ➔ ${res.novoPreco}`);
                    } else if (precoNovoOk && res.novoPreco === n.preco) {
                        n.statusPreco = 'igual';
                    }
                }
                // Verificação só grava estado/preço: status da casa fica.
                if (isOculto === true) GM_setValue(CHAVE_OCULTOS, dictAtual);
                else GM_setValue(CHAVE_NOTAS, dictAtual);
            }

            if (res.indisponivel || statusCasaDe(obterNotas()[url]) === 'gelada') marcarMiniaturaLimpa(url);
            else if (res.imagem) garantirImagemCache(url, res.imagem);
            renderizarSePossivel();
            if (callbackFinal) callbackFinal(alterouPreco, alterouStatus, false, false, false,
                { id: extrairAdId(url), estado: res.estado || (res.vendido ? 'vendido' : (res.indisponivel ? 'excluido' : 'ativo')), preco: res.novoPreco || '' });
        });
    }

    const progressoLote = { ativo: false, parar: false };
    // Pedido de verificação vindo do celular (v0.57.27): só avisa e
    // destaca o botão — quem manda rodar é o Pedro, no PC.
    let pedidoVerificacaoPendente = null;
    let pedidoVerificacaoAvisadoEm = '';

    // Verificação/atualização em lote (v0.57.27): 3 trilhas simultâneas
    // com início desencontrado e pausa humana entre itens da mesma
    // trilha (antes: rajada de 4–12 de uma vez). Botão vira Parar
    // durante a rodada; checkpoint/limitação para TODAS as trilhas.
    // Com empurrarMotor (lista Interesse), cada estado conclusivo ou
    // não confirmado sobe pro motor em lotes de 10, origem 'pc', sem
    // duplicar — são os selos que o Mini Helper mostra. Só lê e anota:
    // não apaga salvo, não mexe em observação/grupo.
    function atualizarLoteLista(urls, btnId, chaveLog, opcoes = {}) {
        if (progressoLote.ativo || urls.length === 0) return;
        const empurrarMotor = !!opcoes.empurrarMotor;

        progressoLote.ativo = true;
        progressoLote.parar = false;
        let proximoIndex = 0;
        let concluidos = 0;
        const cont = { ativo: 0, vendido: 0, excluido: 0, nao_confirmado: 0 };
        // v0.57.41: quebra por status da casa (Interesse/💬 contato/🧊 gelada)
        const listaPorUrl = opcoes.listaPorUrl || null;
        const contPorLista = {};
        const rotuloLista = { interesse: 'Interesse', contato: '💬 em contato', gelada: '🧊 gelada' };
        let alteradosPreco = 0, erros = 0;
        let motivoParada = '';
        let loteMotor = [];
        const jaEmpurrados = new Set();
        let filaEmpurrao = Promise.resolve();
        let falhaMotor = '';

        function definirBotao(texto, cor, disabled) {
            const btn = document.getElementById(btnId);
            if (!btn) return;
            btn.innerText = texto;
            btn.style.background = cor;
            btn.disabled = !!disabled;
        }
        function atualizarProgresso() {
            definirBotao(`⏹ Parar · ${Math.min(concluidos, urls.length)}/${urls.length}`, '#e6a100', false);
            notificar(`Verificando salvos… ${Math.min(concluidos, urls.length)}/${urls.length}`,
                'progresso', { chave: 'atualizacao-lote' });
        }
        const btn = document.getElementById(btnId);
        if (btn) btn.onclick = () => {
            progressoLote.parar = true;
            notificar('Parando a verificação… as em andamento terminam e são gravadas.',
                'progresso', { chave: 'atualizacao-lote' });
        };
        atualizarProgresso();

        function empurrarSePreciso(forcar) {
            if (!empurrarMotor || !loteMotor.length || (!forcar && loteMotor.length < 10)) return filaEmpurrao;
            const enviar = loteMotor.filter(e => e.id && !jaEmpurrados.has(e.id));
            enviar.forEach(e => jaEmpurrados.add(e.id));
            loteMotor = [];
            if (!enviar.length) return filaEmpurrao;
            filaEmpurrao = filaEmpurrao.then(() =>
                requisicaoMotor('POST', '/api/anuncios-estado', { origem: 'pc', estados: enviar })
                    .catch(e => { falhaMotor = (e && e.message) || 'rede'; }));
            return filaEmpurrao;
        }

        const espera = (ms) => new Promise(r => setTimeout(r, ms));

        async function trilha(indice) {
            if (indice > 0) await espera(1500 * indice + Math.random() * 500);
            let primeira = true;
            while (!progressoLote.parar && !motivoParada) {
                const n = proximoIndex++;
                if (n >= urls.length) break;
                if (!primeira) await espera(2000 + Math.random() * 2000);
                primeira = false;
                if (progressoLote.parar || motivoParada) break;
                const url = urls[n];
                const isOcultoItem = obterNotas()[url] ? false : !!obterOcultos()[url];
                await new Promise(resolve => {
                    atualizarItemUnico(url, null, (foiPreco, foiStatus, erro, bloqueado, incerto, info) => {
                        concluidos++;
                        if (erro) {
                            erros++;
                            if (bloqueado) motivoParada = 'limite/checkpoint do Facebook';
                        } else {
                            if (foiPreco) alteradosPreco++;
                            const estado = (info && info.estado) || (incerto ? 'nao_confirmado' : 'ativo');
                            if (cont[estado] != null) cont[estado]++;
                            if (listaPorUrl) {
                                const listaItem = listaPorUrl[url] || 'interesse';
                                if (!contPorLista[listaItem]) contPorLista[listaItem] = { ativo: 0, vendido: 0, excluido: 0, nao_confirmado: 0, total: 0 };
                                if (contPorLista[listaItem][estado] != null) contPorLista[listaItem][estado]++;
                                contPorLista[listaItem].total++;
                            }
                            if (empurrarMotor && info && info.id) {
                                loteMotor.push({
                                    id: info.id, estado,
                                    precoObservado: info.preco || '',
                                    verificadoEm: new Date().toISOString()
                                });
                                empurrarSePreciso(false);
                            }
                        }
                        if (!motivoParada) atualizarProgresso();
                        resolve();
                    }, isOcultoItem);
                });
            }
        }

        const trilhas = Math.max(1, Math.min(3, urls.length));
        Promise.all(Array.from({ length: trilhas }, (_, i) => trilha(i)))
            .then(() => empurrarSePreciso(true))
            .then(() => {
                const completo = concluidos >= urls.length && !motivoParada && !progressoLote.parar;
                GM_setValue(chaveLog, {
                    dataHora: dataFormatada(),
                    total: concluidos,
                    ativos: cont.ativo,
                    excluidos: cont.excluido,
                    vendidos: cont.vendido,
                    alteradosPreco,
                    incertos: cont.nao_confirmado,
                    porLista: listaPorUrl ? contPorLista : undefined
                });
                const resumo = `${cont.ativo} ativo(s) · ${cont.vendido} vendido(s) · ` +
                    `${cont.excluido} excluído(s)` +
                    (cont.nao_confirmado ? ` · ${cont.nao_confirmado} não confirmado(s)` : '') +
                    (alteradosPreco ? ` · ${alteradosPreco} preço(s) alterado(s)` : '') +
                    (listaPorUrl ? ['interesse', 'contato', 'gelada']
                        .filter(l => contPorLista[l] && contPorLista[l].total)
                        .map(l => ` | ${rotuloLista[l]}: ${contPorLista[l].ativo} ativo(s), ${contPorLista[l].vendido} vendido(s), ${contPorLista[l].excluido} excluído(s)` +
                            (contPorLista[l].nao_confirmado ? `, ${contPorLista[l].nao_confirmado} não confirmado(s)` : ''))
                        .join('') : '');
                if (motivoParada) {
                    notificar(`Verificação interrompida (${motivoParada}) em ${concluidos}/${urls.length}: ${resumo}. O que já foi, foi gravado${empurrarMotor ? ' e empurrado pro motor' : ''}.`,
                        'erro', { chave: 'atualizacao-lote' });
                } else if (progressoLote.parar && concluidos < urls.length) {
                    notificar(`Verificação parada por ti em ${concluidos}/${urls.length}: ${resumo}.`,
                        'info', { chave: 'atualizacao-lote' });
                } else {
                    notificar(`Verificação concluída: ${resumo}.${empurrarMotor ? ' Selos atualizados no Mini Helper.' : ''}` +
                        (falhaMotor ? ` (empurrão pro motor falhou: ${falhaMotor})` : ''),
                        falhaMotor ? 'erro' : 'sucesso', { chave: 'atualizacao-lote' });
                }
                // Pedido do celular só se conclui com rodada completa.
                if (completo && empurrarMotor && pedidoVerificacaoPendente) {
                    pedidoVerificacaoPendente = null;
                    requisicaoMotor('POST', '/api/verificacao-pedido', { acao: 'concluir' }).catch(() => {});
                }
                progressoLote.ativo = false;
                progressoLote.parar = false;
                renderizarConteudoJanela();
                // Proteção curta contra clique repetido em sequência.
                let restantes = 10;
                definirBotao(`🛡️ Proteção: aguarde ${restantes}s`, '#2e7d32', true);
                const intervalId = setInterval(() => {
                    restantes--;
                    if (restantes > 0) {
                        definirBotao(`🛡️ Proteção: aguarde ${restantes}s`, '#2e7d32', true);
                    } else {
                        clearInterval(intervalId);
                        renderizarConteudoJanela();
                    }
                }, 1000);
            });
    }

    // Verificar cobre TODOS os status da casa (v0.57.40/41) — gelado
    // também conta, pra ele saber se virou vendido/excluído; resumo
    // quebrado por status, anúncio não troca de status sozinho.
    function atualizarSubListaInteresse() {
        const itens = Object.entries(obterNotas()).map(([url, item]) => ({ url, lista: statusCasaDe(item) }));
        const listaPorUrl = {};
        itens.forEach(i => { listaPorUrl[i.url] = i.lista; });
        atualizarLoteLista(itens.map(i => i.url), 'btn-update-sub-interesse',
            CHAVE_ULTIMO_LOG_INTERESSE, { empurrarMotor: true, listaPorUrl });
    }

    function atualizarSubListaOcultos() {
        const urls = Object.keys(obterOcultos());
        atualizarLoteLista(urls, 'btn-update-sub-ocultos', CHAVE_ULTIMO_LOG_OCULTOS);
    }

    function atualizarSubListaAberto() {
        const urlAberto = extrairUrlAberto();
        if (!urlAberto) {
            mostrarToast('Nenhum anúncio aberto no momento para atualizar.');
            return;
        }
        atualizarLoteLista([urlAberto], 'btn-update-sub-aberto', CHAVE_ULTIMO_LOG_ABERTO);
    }


    // =====================================================================
    // EXPORTACAO GERAL ORGANIZADA (v53.2)
    // Baixa um JSON com TODAS as chaves GM salvas (única exceção desde a
    // v0.57.7: as chaves da sincronização, pra o token nunca vazar).
    // =====================================================================
    const VERSAO_SCRIPT = (typeof GM_info !== 'undefined' && GM_info.script && GM_info.script.version) || '0.54.0';
    // v0.57.7: montagem do pacote separada do download, pra sincronização
    // reaproveitar exatamente o mesmo formato. incluirBackup=false pula a
    // leitura de todas as chaves GM (backup bruto/imagens) — é o caminho do
    // sync enxuto; o padrão (exportação) segue idêntico ao de antes, com uma
    // única exceção de segurança: as chaves da sincronização (token!) nunca
    // entram no pacote exportado.
    function montarPacoteExportacao(incluirBackup = true) {
        const chavesConhecidas = [
            CHAVE_OCULTOS, CHAVE_NOTAS, CHAVE_GELADOS, CHAVE_EM_CONTATO, CHAVE_TERMOS, CHAVE_POS_JANELA,
            CHAVE_APENAS_INTERESSE, CHAVE_IMAGENS, CHAVE_ABA_PRINCIPAL,
            CHAVE_SUB_ABA_FILTROS, CHAVE_SUB_ABA_LISTAS, CHAVE_ULTIMO_LOG_GERAL,
            CHAVE_ULTIMO_LOG_INTERESSE, CHAVE_ULTIMO_LOG_OCULTOS,
            CHAVE_ULTIMO_LOG_ABERTO, CHAVE_PESQUISAS_SALVAS,
            CHAVE_MODO_GRADE_ESPECIFICO, CHAVE_FILTRO_ATIVO,
            CHAVE_FILTROS_NOMEADOS, CHAVE_FILTRO_NOME_ATUAL, CHAVE_BANCO,
            'fb_mp_avaliacao_compra_config_v1', 'fb_mp_avaliacao_compra_itens_v1',
            CHAVE_VEREDITOS_APARELHO
        ];
        const chavesPrivadasSync = [CHAVE_SYNC_ENDPOINT, CHAVE_SYNC_TOKEN, CHAVE_SYNC_AUTO, CHAVE_MOTOR_FILA,
            CHAVE_SYNC_ULTIMO_HASH, CHAVE_SYNC_ULTIMO_ENVIO,
            // Cache do Radar e estado do painel de compra também ficam fora
            // da exportação: é dado buscado de novo, não backup do Pedro.
            CHAVE_RADAR_CACHE, CHAVE_PAINEL_COMPRA_ABERTO];
        let chaves;
        if (incluirBackup) {
            chaves = chavesConhecidas.slice();
            try {
                if (typeof GM_listValues === 'function') {
                    GM_listValues().forEach(k => {
                        if (!chaves.includes(k) && !chavesPrivadasSync.includes(k)) chaves.push(k);
                    });
                }
            } catch (e) { /* segue só com as conhecidas */ }
        } else {
            // Sync enxuto: só o que filtros_e_pesquisas lê; sem varrer o GM inteiro.
            chaves = [CHAVE_FILTROS_NOMEADOS, CHAVE_FILTRO_NOME_ATUAL, CHAVE_TERMOS, CHAVE_PESQUISAS_SALVAS];
        }
        const dados = {};
        chaves.forEach(k => {
            if (chavesPrivadasSync.includes(k)) return; // token nunca sai daqui
            const v = GM_getValue(k, undefined);
            if (v !== undefined) dados[k] = v;
        });

        // ---- Exportação organizada (v53.2; status na casa v0.57.41) ----
        // anuncios_salvos = TODOS os registros da casa (Interesse),
        // cada um com status/status_em/denunciado_em. anuncios_em_contato
        // e anuncios_gelados seguem como subconjuntos legados (compat).
        // Ocultos = lista separada, sem status. Categoria = query/modelo.
        function itemAnuncio(url, d, campoObs, ehCasa) {
            d = d || {};
            const m = String(url).match(/\/item\/(\d+)/);
            return {
                id: m ? m[1] : null,
                url: url,
                titulo: d.titulo || '',
                titulo_original: d.tituloOriginal || '',
                modelo_salvo: d.modeloSalvo || '',
                preco: d.preco || '',
                localizacao: d.localizacao || '',
                categoria: d.query || 'geral',
                observacao: d[campoObs] || '',
                observacao_em: d.obsEm || null,
                observacao_apagada_em: d.observacaoApagadaEm || null,
                vendedor: d.vendedor || null,
                imagem: d.imagem || '',
                vendido: !!d.vendido,
                indisponivel: !!d.indisponivel,
                status_preco: d.statusPreco || 'igual',
                historico: d.historico || [],
                gelado_motivo: d.geladoMotivo || '',
                gelado_em: d.geladoEm || null,
                contato_motivo: d.contatoMotivo || '',
                contato_em: d.contatoEm || null,
                status: ehCasa ? statusCasaDe(d) : null,
                status_em: ehCasa ? (d.statusEm || null) : null,
                denunciado_em: d.denunciadoEm || null,
                conversa_url: linkConversaDe(d) || null,
                lista_em: d.listaEm || null,
                origem_cadastro: d.origemCadastro || null,
                anotacao_celular_em: d.anotacaoCelularEm || null
            };
        }
        function organizar(dict, campoObs, ehCasa) {
            const lista = Object.entries(dict || {}).map(([url, d]) => itemAnuncio(url, d, campoObs, ehCasa));
            const porCategoria = {};
            lista.forEach(i => {
                if (!porCategoria[i.categoria]) porCategoria[i.categoria] = [];
                porCategoria[i.categoria].push(i);
            });
            const comObservacao = lista
                .filter(i => i.observacao && String(i.observacao).trim() !== '')
                .map(i => ({ id: i.id, url: i.url, titulo: i.titulo, preco: i.preco, categoria: i.categoria, observacao: i.observacao }));
            return { total: lista.length, por_categoria: porCategoria, com_observacao: comObservacao, todos: lista };
        }
        limparDuplicatasListas(true);
        const bancoUnificado = sincronizarBanco({ forcar: true });
        const casaDict = obterNotas();
        const contadoresCasa = contadoresStatusCasa(casaDict);
        const salvos = organizar(casaDict, 'texto', true);
        const ocultos = organizar(obterOcultos(), 'comentario', false);
        const gelados = organizar(obterGelados(), 'texto', true);
        const emContato = organizar(obterEmContato(), 'texto', true);

        const agora = new Date();
        const pacote = {
            _meta: {
                ferramenta: 'Marketplace Helper',
                versao_script: VERSAO_SCRIPT,
                exportado_em: agora.toISOString(),
                total_anuncios_salvos: salvos.total,
                total_anuncios_ocultos: ocultos.total,
                total_anuncios_gelados: gelados.total,
                total_anuncios_em_contato: emContato.total,
                total_casa: contadoresCasa.todos,
                total_status_interesse: contadoresCasa.interesse,
                total_status_contato: contadoresCasa.contato,
                total_status_gelada: contadoresCasa.gelada,
                total_casa_vendidos: contadoresCasa.vendidos,
                total_casa_excluidos: contadoresCasa.excluidos,
                salvos_com_observacao: salvos.com_observacao.length,
                ocultos_com_observacao: ocultos.com_observacao.length,
                gelados_com_observacao: gelados.com_observacao.length,
                em_contato_com_observacao: emContato.com_observacao.length,
                categorias_salvos: Object.keys(salvos.por_categoria),
                categorias_ocultos: Object.keys(ocultos.por_categoria),
                categorias_gelados: Object.keys(gelados.por_categoria),
                categorias_em_contato: Object.keys(emContato.por_categoria),
                total_banco_unificado: Object.keys(bancoUnificado.itens).length,
                total_vereditos_aparelho: Object.values(dados[CHAVE_VEREDITOS_APARELHO] || {}).reduce((soma, g) => soma + ((g && g.registros) || []).length, 0),
                total_vendidos_banco: Object.values(bancoUnificado.itens).filter(r => ['vendido','pendente','reservado'].includes(r.status)).length
            },
            banco_unificado: bancoUnificado,
            anuncios_salvos: salvos,
            anuncios_ocultos: ocultos,
            anuncios_gelados: gelados,
            anuncios_em_contato: emContato,
            observacoes: {
                dos_salvos: salvos.com_observacao,
                dos_ocultos: ocultos.com_observacao,
                dos_gelados: gelados.com_observacao,
                dos_em_contato: emContato.com_observacao
            },
            vereditos_aparelho: dados[CHAVE_VEREDITOS_APARELHO] || {},
            filtros_e_pesquisas: {
                filtros_nomeados: dados[CHAVE_FILTROS_NOMEADOS] || {},
                filtro_atual: dados[CHAVE_FILTRO_NOME_ATUAL] || '',
                termos_exclusao: dados[CHAVE_TERMOS] || '',
                pesquisas_salvas: dados[CHAVE_PESQUISAS_SALVAS] || {}
            },
            dados_brutos_backup: incluirBackup ? dados : undefined
        };
        return pacote;
    }
    function exportarBancoCompleto() {
        const pacote = montarPacoteExportacao();
        const dataNome = new Date().toISOString().slice(0, 10);
        const blob = new Blob([JSON.stringify(pacote, null, 2)], { type: 'application/json;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `marketplace-helper-exportacao-geral-${dataNome}.json`;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
        mostrarToast(`Exportação geral pronta:\n${pacote._meta.total_anuncios_salvos} anúncios salvos (${pacote._meta.salvos_com_observacao} com observação)\n${pacote._meta.total_anuncios_ocultos} anúncios ocultos (${pacote._meta.ocultos_com_observacao} com observação)\n${pacote._meta.total_banco_unificado} registros no banco unificado`);
        // v0.57.7: exportou = bom momento pra deixar o app da barra lateral em dia.
        try { agendarSyncSalvos('exportacao'); } catch (e) { /* sync é acessório */ }
    }


    // =====================================================================
    // SINCRONIZAÇÃO AUTOMÁTICA DOS SALVOS (v0.57.7)
    // Envia o pacote enxuto {_meta, banco_unificado, anuncios_salvos,
    // anuncios_ocultos} via POST pro endpoint intermediário que alimenta o
    // app da barra lateral (salvos/ocultos/vendidos), que lê de lá por GET.
    // Endpoint/token/auto/hash moram SÓ no armazenamento do Tampermonkey —
    // token nunca no código e nunca na exportação geral. Sem token, o
    // módulo é inerte: nenhum envio, nenhum ruído; o botão ☁️ abre a
    // configuração no primeiro clique. Feedback só pela barra de
    // notificações, chave 'sync-salvos' (progresso vira concluído/erro).
    // Gatilhos: salvarBanco() (funil do banco) + fim de coleta/verificação
    // + exportação, tudo com debounce de 20s e intervalo mínimo de 60s
    // entre envios; rede de segurança: checagem a cada 5 min (pega os
    // caminhos que gravam notas/ocultos direto no GM sem passar pelo
    // banco) e uma checagem 30s após abrir a página. Só envia se o hash
    // do pacote mudou desde o último envio confirmado.
    // =====================================================================
    // v0.57.43: nuvem espera ~50s sem interação (cada ação reagenda)
    // ou ele sair de perto (hidden/blur); teto de 4 min desde a
    // primeira pendência pra não ficar velho demais interagindo.
    const SYNC_DEBOUNCE_MS = 50000;
    const SYNC_TETO_ESPERA_MS = 4 * 60 * 1000;
    const SYNC_INTERVALO_MIN_MS = 60000;
    const SYNC_CHECAGEM_PERIODICA_MS = 5 * 60 * 1000;
    const SYNC_RETRY_APOS_FALHA_MS = 15 * 60 * 1000;
    let syncTimer = null;
    let syncEnviando = false;
    let syncSuprimirAgendamento = false;
    let syncUltimaFalhaEm = 0;
    let syncPendente = false;
    let syncPrimeiraPendenciaEm = 0;
    let syncConfigCache = null;

    function obterConfigSync() {
        if (!syncConfigCache) {
            syncConfigCache = {
                endpoint: GM_getValue(CHAVE_SYNC_ENDPOINT, SYNC_ENDPOINT_PADRAO) || SYNC_ENDPOINT_PADRAO,
                token: GM_getValue(CHAVE_SYNC_TOKEN, '') || '',
                // Automático ligado por padrão; sem token não envia nada.
                auto: GM_getValue(CHAVE_SYNC_AUTO, true) !== false,
                ultimoHash: GM_getValue(CHAVE_SYNC_ULTIMO_HASH, '') || '',
                ultimoEnvioEm: GM_getValue(CHAVE_SYNC_ULTIMO_ENVIO, 0) || 0
            };
        }
        return syncConfigCache;
    }
    function salvarConfigSync(parcial) {
        const cfg = obterConfigSync();
        Object.assign(cfg, parcial);
        GM_setValue(CHAVE_SYNC_ENDPOINT, cfg.endpoint);
        GM_setValue(CHAVE_SYNC_TOKEN, cfg.token);
        GM_setValue(CHAVE_SYNC_AUTO, cfg.auto);
        GM_setValue(CHAVE_SYNC_ULTIMO_HASH, cfg.ultimoHash);
        GM_setValue(CHAVE_SYNC_ULTIMO_ENVIO, cfg.ultimoEnvioEm);
        return cfg;
    }
    // FNV-1a 32 bits + tamanho: basta pra detectar mudança do pacote.
    // O pacote pode ter MBs; o hash roda sobre a string já montada pro
    // envio (uma passada linear, sem montar nada a mais).
    function hashSync(texto) {
        let h = 0x811c9dc5;
        for (let i = 0; i < texto.length; i++) {
            h ^= texto.charCodeAt(i);
            h = Math.imul(h, 0x01000193);
        }
        return texto.length + ':' + (h >>> 0).toString(16);
    }
    function montarPacoteSync() {
        // Montar chama sincronizarBanco() -> salvarBanco() -> agendarSyncSalvos():
        // suprime pra checagem não reagendar a si mesma em loop.
        syncSuprimirAgendamento = true;
        try {
            const completo = montarPacoteExportacao(false);
            // Enxuga pro que o app Salvos realmente lê, sem mudar o resultado
            // lá: salvos/ocultos só com "todos" (por_categoria/com_observacao
            // são duplicação do formato de exportação) e banco só com itens
            // não-ativos (viram "coletado" no app) ou que enriquecem um
            // salvo/oculto. Banco ativo fora das listas o app ignora — e é
            // ele que estouraria o limite de corpo da Vercel (~4,5 MB).
            const urlsListas = new Set();
            [completo.anuncios_salvos, completo.anuncios_ocultos, completo.anuncios_gelados, completo.anuncios_em_contato].forEach(l => {
                ((l && l.todos) || []).forEach(i => { if (i && i.url) urlsListas.add(i.url); });
            });
            const itensBanco = {};
            const itens = (completo.banco_unificado && completo.banco_unificado.itens) || {};
            Object.entries(itens).forEach(([url, r]) => {
                if (urlsListas.has(url) || (r && r.status && r.status !== 'ativo')) itensBanco[url] = r;
            });
            const enxugar = (l) => ({ total: (l && l.total) || 0, todos: (l && l.todos) || [] });
            return {
                _meta: completo._meta,
                banco_unificado: { itens: itensBanco },
                anuncios_salvos: enxugar(completo.anuncios_salvos),
                anuncios_ocultos: enxugar(completo.anuncios_ocultos),
                anuncios_gelados: enxugar(completo.anuncios_gelados),
                anuncios_em_contato: enxugar(completo.anuncios_em_contato)
            };
        } finally {
            syncSuprimirAgendamento = false;
        }
    }
    function agendarSyncSalvos(motivo) {
        try {
            if (syncSuprimirAgendamento) return;
            const cfg = obterConfigSync();
            if (!cfg.token || !cfg.auto) return;
            if (!syncPendente) { syncPendente = true; syncPrimeiraPendenciaEm = Date.now(); }
            let espera = SYNC_DEBOUNCE_MS;
            if (syncPrimeiraPendenciaEm) {
                const ateTeto = SYNC_TETO_ESPERA_MS - (Date.now() - syncPrimeiraPendenciaEm);
                espera = Math.min(espera, Math.max(0, ateTeto));
            }
            if (cfg.ultimoEnvioEm) {
                const desdeUltimo = Date.now() - cfg.ultimoEnvioEm;
                if (desdeUltimo < SYNC_INTERVALO_MIN_MS) {
                    espera = Math.max(espera, SYNC_INTERVALO_MIN_MS - desdeUltimo);
                }
            }
            if (syncUltimaFalhaEm) {
                const desdeFalha = Date.now() - syncUltimaFalhaEm;
                if (desdeFalha < SYNC_RETRY_APOS_FALHA_MS) {
                    espera = Math.max(espera, SYNC_RETRY_APOS_FALHA_MS - desdeFalha);
                }
            }
            clearTimeout(syncTimer);
            syncTimer = setTimeout(() => enviarSyncSalvos('auto'), espera);
        } catch (e) { /* sync nunca quebra o Helper */ }
    }
    // v0.57.42: antes de empurrar, baixa do motor só o que nasceu/
    // mudou no celular (origem_cadastro/anotacao_celular_em, do
    // compartilhar -> garimpo) e mescla nas listas locais pela
    // fusão de sempre (status mais novo, observação vazia nunca
    // apaga, 'geral' nunca sobrescreve grupo). Sem isso, o sync do
    // PC apagaria a anotação feita no iPhone. Falha na baixa não
    // bloqueia o envio: o servidor preserva o item do celular.
    let syncBaixandoCelular = false;
    function baixarAnotacoesCelular(cfg, continuar) {
        if (syncBaixandoCelular) { continuar(); return; }
        syncBaixandoCelular = true;
        const fim = () => { syncBaixandoCelular = false; continuar(); };
        try {
            GM_xmlhttpRequest({
                method: 'GET',
                url: cfg.endpoint,
                headers: { 'Authorization': 'Bearer ' + cfg.token },
                timeout: 30000,
                onload: (resp) => {
                    try {
                        if (resp.status >= 200 && resp.status < 300) {
                            const pacote = JSON.parse(resp.responseText || '{}');
                            const doCelular = (l) => ({
                                total: 0,
                                todos: (((l && l.todos) || []).filter(i =>
                                    i && (i.origem_cadastro === 'celular' || i.anotacao_celular_em)))
                            });
                            const filtrado = {
                                anuncios_salvos: doCelular(pacote.anuncios_salvos),
                                anuncios_ocultos: doCelular(pacote.anuncios_ocultos),
                                anuncios_gelados: { total: 0, todos: [] },
                                anuncios_em_contato: { total: 0, todos: [] }
                            };
                            const total = filtrado.anuncios_salvos.todos.length +
                                filtrado.anuncios_ocultos.todos.length;
                            if (total) {
                                const mesclados = fundirPacoteSalvos(filtrado);
                                if (mesclados) {
                                    notificar('📱 Anotação do celular mesclada: ' + mesclados +
                                        ' anúncio(s) do garimpo entraram/atualizaram nas listas.', 'sucesso',
                                        { chave: 'sync-celular' });
                                }
                            }
                        }
                    } catch (e) { /* baixa é rede de proteção, nunca quebra o sync */ }
                    fim();
                },
                onerror: fim,
                ontimeout: fim
            });
        } catch (e) { fim(); }
    }
    // origem: 'manual' (botão/menu) | 'configuracao' | 'auto' | 'periodico'.
    // Manual/configuração furam o intervalo mínimo e avisam quando pulam;
    // automático/periódico pulam em silêncio e respeitam o retry pós-falha.
    function enviarSyncSalvos(origem) {
        const cfgBaixa = obterConfigSync();
        if (cfgBaixa.token && !syncBaixandoCelular) {
            baixarAnotacoesCelular(cfgBaixa, () => enviarSyncSalvosInterno(origem));
            return;
        }
        enviarSyncSalvosInterno(origem);
    }
    function enviarSyncSalvosInterno(origem) {
        try {
            const cfg = obterConfigSync();
            const manual = origem === 'manual' || origem === 'configuracao';
            if (!cfg.token) {
                if (manual) {
                    notificar('☁️ Sincronização sem token configurado — nada enviado. Configure pelo botão ☁️ ou pelo menu do Tampermonkey.', 'info', { chave: 'sync-salvos' });
                }
                return;
            }
            // v0.57.30: a sincronização já deixa as miniaturas
            // prontinhas (Interesse ganha/atualiza, encerrados e
            // ocultos perdem), mesmo se o pacote em si não mudou.
            try { manterMiniaturasNaSincronizacao(origem); } catch (e) { /* acessório */ }
            if (syncEnviando) {
                if (manual) notificar('☁️ Sincronização já em andamento…', 'progresso', { chave: 'sync-salvos' });
                return;
            }
            if (!manual && syncUltimaFalhaEm && Date.now() - syncUltimaFalhaEm < SYNC_RETRY_APOS_FALHA_MS) return;
            const pacote = montarPacoteSync();
            const corpo = JSON.stringify(pacote);
            // exportado_em muda a cada montagem: fora do hash, senão nunca pula.
            const hash = hashSync(corpo.replace(/"exportado_em":"[^"]*"/, '"exportado_em":""'));
            if (hash === cfg.ultimoHash) {
                syncPendente = false; syncPrimeiraPendenciaEm = 0;
                if (manual) {
                    notificar(`☁️ Salvos já sincronizados, sem mudança desde ${cfg.ultimoEnvioEm ? horaNotif(cfg.ultimoEnvioEm) : 'o último envio'}: ${pacote.anuncios_salvos.total} salvos · ${pacote.anuncios_ocultos.total} ocultos · ${(pacote.anuncios_gelados && pacote.anuncios_gelados.total) || 0} gelados · ${(pacote.anuncios_em_contato && pacote.anuncios_em_contato.total) || 0} em contato.`, 'info', { chave: 'sync-salvos' });
                }
                return;
            }
            syncEnviando = true;
            const totalSalvos = pacote.anuncios_salvos.total;
            const totalOcultos = pacote.anuncios_ocultos.total;
            const totalGelados = (pacote.anuncios_gelados && pacote.anuncios_gelados.total) || 0;
            const totalContato = (pacote.anuncios_em_contato && pacote.anuncios_em_contato.total) || 0;
            notificar(`☁️ Sincronizando salvos… ${totalSalvos} salvos · ${totalOcultos} ocultos · ${totalGelados} gelados · ${totalContato} em contato`, 'progresso', { chave: 'sync-salvos' });
            GM_xmlhttpRequest({
                method: 'POST',
                url: cfg.endpoint,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + cfg.token
                },
                data: corpo,
                timeout: 30000,
                onload: (resp) => {
                    syncEnviando = false;
                    try {
                        if (resp.status >= 200 && resp.status < 300) {
                            syncUltimaFalhaEm = 0;
                            syncPendente = false; syncPrimeiraPendenciaEm = 0;
                            salvarConfigSync({ ultimoHash: hash, ultimoEnvioEm: Date.now() });
                            notificar(`☁️ Salvos sincronizados às ${horaNotif(Date.now())}: ${totalSalvos} salvos · ${totalOcultos} ocultos · ${totalGelados} gelados · ${totalContato} em contato.`, 'sucesso', { chave: 'sync-salvos' });
                        } else if (resp.status === 401 || resp.status === 403) {
                            syncUltimaFalhaEm = Date.now(); agendarSyncSalvos('retry');
                            notificar(`☁️ Token de sincronização recusado (HTTP ${resp.status}) — confira o token na configuração. Nada foi sincronizado.`, 'erro', { chave: 'sync-salvos' });
                        } else {
                            syncUltimaFalhaEm = Date.now(); agendarSyncSalvos('retry');
                            notificar(`☁️ Falha na sincronização: HTTP ${resp.status}${resp.statusText ? ' ' + resp.statusText : ''}. Tenta de novo sozinho mais tarde.`, 'erro', { chave: 'sync-salvos' });
                        }
                    } catch (e) { /* feedback nunca quebra o Helper */ }
                },
                onerror: (resp) => {
                    syncEnviando = false;
                    syncUltimaFalhaEm = Date.now(); agendarSyncSalvos('retry');
                    try {
                        notificar(`☁️ Falha de rede na sincronização${resp && resp.error ? ': ' + resp.error : ''}. Tenta de novo sozinho mais tarde.`, 'erro', { chave: 'sync-salvos' });
                    } catch (e) { /* feedback nunca quebra o Helper */ }
                },
                ontimeout: () => {
                    syncEnviando = false;
                    syncUltimaFalhaEm = Date.now(); agendarSyncSalvos('retry');
                    try {
                        notificar('☁️ Sincronização sem resposta em 30s (timeout). Tenta de novo sozinho mais tarde.', 'erro', { chave: 'sync-salvos' });
                    } catch (e) { /* feedback nunca quebra o Helper */ }
                }
            });
        } catch (e) {
            syncEnviando = false;
            try {
                notificar('☁️ Erro ao preparar a sincronização: ' + (e && e.message ? e.message : e), 'erro', { chave: 'sync-salvos' });
            } catch (_) { /* feedback nunca quebra o Helper */ }
        }
    }
    function sincronizarSalvosAgora(origem) {
        try {
            clearTimeout(syncTimer); syncTimer = null;
            try { flushBancoPendente(); } catch (e) { /* pacote força de novo */ }
            try { manterMiniaturasNaSincronizacao('manual'); } catch (e) { /* acessório */ }
            const cfg = obterConfigSync();
            // Primeiro clique no botão sem token: abre a configuração e,
            // se ele salvar um token, já envia na sequência.
            if (!cfg.token && origem === 'botao') {
                if (configurarSyncSalvos()) enviarSyncSalvos('configuracao');
                return;
            }
            enviarSyncSalvos('manual');
        } catch (e) { /* sync nunca quebra o Helper */ }
    }
    // Retorna true se ficou um token configurado. prompt() só aqui, na
    // configuração — o resto do feedback é a barra de notificações.
    function configurarSyncSalvos() {
        try {
            const cfg = obterConfigSync();
            // Um prompt só, aceitando os dois formatos (v0.57.8): só o
            // token (usa o endpoint padrão) ou a URL completa com
            // ?token= (extrai token e endpoint dela).
            const digitado = prompt(
                '☁️ Sincronização dos salvos — cole UMA das opções:\n' +
                '• só o token (o endereço padrão é usado sozinho)\n' +
                '• ou a URL completa de sincronização, com ?token= no fim\n' +
                '• deixe vazio pra manter o atual' + (cfg.token ? ' (já existe um token)' : ' (nenhum configurado ainda)') + '\n' +
                '• digite - pra apagar o token e desligar o envio', '');
            if (digitado === null) {
                notificar('☁️ Configuração de sincronização cancelada — nada mudou.', 'info', { chave: 'sync-salvos' });
                return false;
            }
            let endpointLimpo = cfg.endpoint || SYNC_ENDPOINT_PADRAO;
            let token = cfg.token;
            const t = digitado.trim();
            if (t === '-') {
                token = '';
            } else if (/^https:\/\//i.test(t)) {
                let url;
                try { url = new URL(t); } catch (e) { url = null; }
                if (!url) {
                    notificar('☁️ URL de sincronização inválida — confira o que foi colado. Nada mudou.', 'erro', { chave: 'sync-salvos' });
                    return false;
                }
                const tokenDaUrl = (url.searchParams.get('token') || '').trim();
                endpointLimpo = url.origin + url.pathname;
                if (tokenDaUrl) token = tokenDaUrl;
                else if (!token) {
                    notificar('☁️ A URL colada não tem ?token= e nenhum token está configurado — cole a URL completa ou só o token. Nada mudou.', 'erro', { chave: 'sync-salvos' });
                    return false;
                }
            } else if (t) {
                if (/\s/.test(t) || t.length < 8) {
                    notificar('☁️ Isso não parece token nem URL de sincronização — cole só o token ou a URL completa com ?token=. Nada mudou.', 'erro', { chave: 'sync-salvos' });
                    return false;
                }
                token = t;
                endpointLimpo = SYNC_ENDPOINT_PADRAO;
            }
            // Configuração nova zera o hash: próximo envio é garantido,
            // mesmo que o conteúdo não tenha mudado.
            salvarConfigSync({ endpoint: endpointLimpo, token: token, ultimoHash: '' });
            notificar(token
                ? '☁️ Sincronização configurada — token guardado só no Tampermonkey.'
                : '☁️ Token apagado — sincronização desligada até configurar de novo.',
                token ? 'sucesso' : 'info', { chave: 'sync-salvos' });
            return !!token;
        } catch (e) {
            return false;
        }
    }

    // QR do token (v0.57.25): passar o token pro celular/outro navegador
    // sem cavar o JSON de armazenamento do Tampermonkey. O QR é gerado
    // localmente (biblioteca embutida abaixo, MIT), o token em texto não
    // aparece, e a janela fecha sozinha em 60s. Quem lê o QR com a câmera
    // copia o texto e cola onde precisar (garimpo, outro navegador).
    function mostrarQrTokenSync() {
        try {
            const cfg = obterConfigSync();
            if (!cfg.token) {
                notificar('☁️ Nenhum token configurado ainda — configure pelo menu ☁️ antes de mostrar o QR.', 'info', { chave: 'sync-salvos' });
                return;
            }
            document.getElementById('fb-mp-qr-token')?.remove();
            const qr = qrcode(0, 'M');
            qr.addData(cfg.token);
            qr.make();
            const modulos = qr.getModuleCount();
            const escala = Math.max(4, Math.floor(320 / modulos));
            const margem = escala * 4;
            const lado = modulos * escala + margem * 2;
            const fundo = document.createElement('div');
            fundo.id = 'fb-mp-qr-token';
            fundo.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;';
            const caixa = document.createElement('div');
            caixa.style.cssText = 'background:#fff;color:#111;border-radius:16px;padding:20px 22px;text-align:center;font-family:system-ui,sans-serif;max-width:92vw;box-shadow:0 18px 60px rgba(0,0,0,.5);';
            const titulo = document.createElement('div');
            titulo.textContent = '📱 Token de sincronização';
            titulo.style.cssText = 'font-size:17px;font-weight:700;margin-bottom:6px;';
            const instrucao = document.createElement('div');
            instrucao.textContent = 'Aponta a câmera do iPhone, copia o texto que aparecer e cola na página do garimpo (ou no navegador novo). Fecha sozinho em 60s.';
            instrucao.style.cssText = 'font-size:13px;line-height:1.45;margin-bottom:14px;max-width:340px;';
            const canvas = document.createElement('canvas');
            canvas.width = lado; canvas.height = lado;
            canvas.style.cssText = 'display:block;margin:0 auto;image-rendering:pixelated;';
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, lado, lado);
            ctx.fillStyle = '#000';
            for (let linha = 0; linha < modulos; linha++) {
                for (let coluna = 0; coluna < modulos; coluna++) {
                    if (qr.isDark(linha, coluna)) {
                        ctx.fillRect(margem + coluna * escala, margem + linha * escala, escala, escala);
                    }
                }
            }
            const fechar = document.createElement('button');
            fechar.textContent = 'Fechar';
            fechar.style.cssText = 'margin-top:14px;background:#4c1d95;color:#fff;border:0;border-radius:8px;padding:9px 26px;font-size:14px;font-weight:700;cursor:pointer;';
            const aviso = document.createElement('div');
            aviso.textContent = 'Não manda print disso pra ninguém: quem lê esse QR fica com a chave da tua base.';
            aviso.style.cssText = 'font-size:12px;color:#b91c1c;margin-top:10px;max-width:340px;';
            caixa.append(titulo, instrucao, canvas, fechar, aviso);
            fundo.appendChild(caixa);
            document.body.appendChild(fundo);
            const fecharTudo = () => fundo.remove();
            fechar.addEventListener('click', fecharTudo);
            fundo.addEventListener('click', (ev) => { if (ev.target === fundo) fecharTudo(); });
            setTimeout(fecharTudo, 60000);
        } catch (e) {
            notificar('☁️ Não consegui gerar o QR do token: ' + (e && e.message ? e.message : e), 'erro', { chave: 'sync-salvos' });
        }
    }

    function alternarSyncAutomatico() {
        try {
            const cfg = obterConfigSync();
            salvarConfigSync({ auto: !cfg.auto });
            notificar(cfg.auto
                ? '☁️ Sincronização automática ligada: envia ~50s depois da última mudança, ou ao sair da aba/janela,, só se o conteúdo mudou.'
                : '☁️ Sincronização automática desligada: só envia pelo botão ☁️ ou pelo menu do Tampermonkey.',
                'info', { chave: 'sync-salvos' });
            if (cfg.auto) agendarSyncSalvos('ligou-auto');
        } catch (e) { /* sync nunca quebra o Helper */ }
    }
    // Rede de segurança + partida: checagem periódica de 5 min e uma 30s
    // após abrir a página (pega mudança de outra sessão/envio que falhou).
    // Sem token ou com automático desligado, não monta pacote nenhum.
    try {
        const checarSyncPeriodico = (inicial) => {
            try {
                const cfg = obterConfigSync();
                // v0.57.43: periódica só monta pacote se há pendência
                // (a inicial de 30s pega envio que ficou de outra sessão).
                if (cfg.token && cfg.auto && (inicial || syncPendente)) enviarSyncSalvos('periodico');
            } catch (e) { /* sync nunca quebra o Helper */ }
        };
        setInterval(() => checarSyncPeriodico(false), SYNC_CHECAGEM_PERIODICA_MS);
        setTimeout(() => checarSyncPeriodico(true), 30000);
        // v0.57.43 "saiu de perto": flush do banco derivado + nuvem
        // imediata se pendente (respeitando intervalo mínimo/retry;
        // se ainda não pode, o timer agendado continua valendo).
        const aoSairDePerto = () => {
            try { flushBancoPendente(); } catch (e) { /* nunca trava a saída */ }
            try {
                const cfg = obterConfigSync();
                if (!cfg.token || !cfg.auto || !syncPendente || syncEnviando) return;
                const agora = Date.now();
                const podeEnviar = (!cfg.ultimoEnvioEm || agora - cfg.ultimoEnvioEm >= SYNC_INTERVALO_MIN_MS) &&
                    (!syncUltimaFalhaEm || agora - syncUltimaFalhaEm >= SYNC_RETRY_APOS_FALHA_MS);
                if (podeEnviar) { clearTimeout(syncTimer); syncTimer = null; enviarSyncSalvos('saida'); }
                else agendarSyncSalvos('saida');
            } catch (e) { /* sync nunca quebra o Helper */ }
        };
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') aoSairDePerto();
        });
        window.addEventListener('blur', aoSairDePerto);
        window.addEventListener('pagehide', aoSairDePerto);
        // Pedido de verificação do celular (v0.57.27): avisa uma vez por
        // pedido e destaca o botão; nunca roda varredura sozinho.
        const checarPedidoVerificacao = async () => {
            try {
                const cfg = obterConfigSync();
                if (!cfg.token || progressoLote.ativo) return;
                const pedido = await requisicaoMotor('GET', '/api/verificacao-pedido');
                if (pedido && pedido.pendente) {
                    pedidoVerificacaoPendente = pedido;
                    const marca = String(pedido.pedidoEm || '');
                    if (marca && marca !== pedidoVerificacaoAvisadoEm) {
                        pedidoVerificacaoAvisadoEm = marca;
                        notificar('📱 Pedido do celular: verificar os salvos. Clica em "Verificar salvos" em Listas → Interesse quando quiser rodar.',
                            'info', { chave: 'pedido-verificacao' });
                        renderizarConteudoJanela();
                    }
                } else {
                    pedidoVerificacaoPendente = null;
                }
            } catch (e) { /* pedido é acessório, nunca quebra o Helper */ }
        };
        setInterval(checarPedidoVerificacao, 90 * 1000);
        setTimeout(checarPedidoVerificacao, 8000);
    } catch (e) { /* sync nunca quebra o Helper */ }

    // =====================================================================
    // JANELA FLUTUANTE
    // =====================================================================
    function criarJanelaFlutuante() {
        if (document.getElementById('janela-flutuante-mp') || !document.body) return;

        const posSalva = GM_getValue(CHAVE_POS_JANELA, { top: '80px', left: '20px', width: '350px', height: '540px' });
        const abaPrincipalInicial = obterAbaPrincipal();

        const janela = document.createElement('div');
        janela.id = 'janela-flutuante-mp';
        janela.setAttribute('data-aba-principal', abaPrincipalInicial);

        janela.style.cssText = `
            position: fixed;
            top: ${posSalva.top};
            left: ${posSalva.left};
            width: ${posSalva.width};
            height: ${posSalva.height};
            max-height: 85vh;
            z-index: 999999;
            background: #242526;
            color: #e4e6eb;
            border-radius: 10px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.6);
            font-family: Segoe UI, sans-serif;
            display: flex;
            flex-direction: column;
            border: 1px solid #3e4042;
            resize: both;
            overflow: hidden;
            min-width: 280px;
            min-height: 240px;
            box-sizing: border-box;
        `;

        const estiloTabPrincipal = 'flex: 1; background: transparent; color: #b0b3b8; border: none; padding: 7px 4px; font-size: 11px; font-weight: bold; cursor: pointer; text-align: center; border-bottom: 2px solid transparent;';

        janela.innerHTML = `
            <style>
                /* Tema PJ Mobile (v0.56.1): roxo da marca, hierarquia e respiro. */
                #janela-flutuante-mp button { transition: filter .15s ease, background .15s ease; }
                #janela-flutuante-mp button:hover { filter: brightness(1.15); }
                #janela-flutuante-mp input:focus, #janela-flutuante-mp textarea:focus,
                #janela-flutuante-mp select:focus { outline: 1px solid #7c3aed !important; border-color: #7c3aed !important; }
                #janela-flutuante-mp ::-webkit-scrollbar { width: 8px; }
                #janela-flutuante-mp ::-webkit-scrollbar-thumb { background: #4c1d95; border-radius: 4px; }
                #janela-flutuante-mp ::-webkit-scrollbar-track { background: transparent; }
                /* v0.57.26: coluna flex rolável — filho NÃO encolhe pra
                   caber, transborda e rola (mesma correção da v0.57.20
                   no painel de compra, que faltava aqui). Sem isso, na
                   página real do Facebook a lista de Interesse parava
                   de rolar no meio: o conteúdo era esmagado em vez de
                   transbordar. Vale pra Listas (Interesse/Ocultos/
                   Vendidos), Filtros e Item Aberto. */
                #janela-conteudo > * { flex-shrink: 0; }
                #container-grupos-sublista > details > div > * { flex-shrink: 0; }
            </style>
            <div id="janela-topo-drag" style="padding: 8px 10px; background: linear-gradient(135deg, #3b0764 0%, #1c1e21 75%); border-bottom: 2px solid #7c3aed; cursor: move; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 4px; user-select: none; flex-shrink: 0;">
                <span style="font-size: 13px; font-weight: bold; color: #e4e6eb; order: 1;">🟣 Marketplace Helper <span id="helper-versao" title="Versão instalada do Marketplace Helper" style="font-size: 10px; font-weight: normal; color: #c4b5fd;">v${(typeof GM_info !== 'undefined' && GM_info.script && GM_info.script.version) ? GM_info.script.version : '?'}</span></span>
                <button id="btn-minimizar-janela" title="Minimizar/maximizar o painel" style="order: 2; margin-left: auto; align-self: center; background: none; border: none; color: #b0b3b8; font-size: 14px; line-height: 1; padding: 2px 4px; cursor: pointer; flex-shrink: 0;">⎯</button>
                <span style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: flex-start; order: 3; flex: 1 1 100%;">
                    <button id="btn-saude-helper" aria-expanded="false" title="Saúde dos seletores: clique pra ver quais âncoras do Facebook estão respondendo" style="background: #3a3b3c; border: 1px solid #4c1d95; color: #e4e6eb; font-size: 10px; font-weight: bold; padding: 3px 8px; border-radius: 6px; cursor: pointer;">🟢 seletores OK</button>
                    <button id="btn-sync-salvos" title="☁️ Sincronizar salvos/ocultos/vendidos com o app da barra lateral: clique pra enviar agora (sem token configurado, abre a configuração)" style="background: #3a3b3c; border: 1px solid #4c1d95; color: #e4e6eb; font-size: 10px; font-weight: bold; padding: 3px 8px; border-radius: 6px; cursor: pointer;">☁️</button>
                    <button id="btn-painel-compra" aria-expanded="false" title="Painel de compra: busca de aparelho com AnTuTu, custo de tela e vendidos do Radar, e calculadora de compra ligada à avaliação" style="background: #3a3b3c; border: 1px solid #4c1d95; color: #e4e6eb; font-size: 10px; font-weight: bold; padding: 3px 8px; border-radius: 6px; cursor: pointer;">📊 Compra</button>
                    <button id="btn-exportar-banco" title="Exportar banco completo: baixa um JSON com tudo que o Marketplace Helper salva (filtros, pesquisas, listas, notas, ocultos...)" style="background: #3a3b3c; border: 1px solid #4c1d95; color: #e4e6eb; font-size: 10px; font-weight: bold; padding: 3px 8px; border-radius: 6px; cursor: pointer;">⬇ Banco</button>
                </span>
            </div>
            <div id="helper-saude-detalhes" style="display: none; background: #1c1e21; border-bottom: 1px solid #3e4042; padding: 6px 10px; font-size: 10px; color: #b0b3b8; line-height: 1.5; flex-shrink: 0;"></div>
            <div id="helper-notif-barra" aria-expanded="false" title="Notificações do Helper: clique pra ver o histórico da sessão" style="display: flex; align-items: center; gap: 6px; background: #1c1e21; border-bottom: 1px solid #3e4042; border-left: 4px solid #7c3aed; padding: 6px 10px; font-size: 11px; color: #e4e6eb; cursor: pointer; user-select: none; flex-shrink: 0;">
                <span id="helper-notif-icone">🔔</span>
                <span id="helper-notif-texto" style="flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Nenhuma notificação nesta sessão</span>
                <span id="helper-notif-hora" style="color: #8a8d91; font-size: 9px; white-space: nowrap;"></span>
                <span id="helper-notif-seta" style="color: #b0b3b8; font-size: 10px;">▾</span>
            </div>
            <div id="helper-notif-historico" style="display: none; background: #18191a; border-bottom: 1px solid #3e4042; padding: 6px 10px; font-size: 10px; color: #e4e6eb; line-height: 1.45; max-height: 180px; overflow-y: auto; flex-shrink: 0;"></div>
            <div id="janela-tabs-principais" style="display: flex; background: #18191a; border-bottom: 1px solid #3e4042; flex-shrink: 0;">
                <button id="tab-main-filtros" style="${estiloTabPrincipal}">Filtros</button>
                <button id="tab-main-listas" style="${estiloTabPrincipal}">Listas</button>
                <button id="tab-main-item" style="${estiloTabPrincipal}">Item: Aberto</button>
            </div>
            <div id="sub-tabs-container" style="display: flex; background: #1c1e21; border-bottom: 1px solid #3e4042; padding: 6px; gap: 6px; flex-shrink: 0;"></div>
            <div id="janela-conteudo" style="flex: 1 1 auto; min-height: 0; padding: 8px; overflow-y: auto !important; overflow-x: hidden; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 8px;">
            </div>
        `;

        document.body.appendChild(janela);

        const cabecalhoDrag = document.getElementById('janela-topo-drag');
        let isDragging = false, offsetX = 0, offsetY = 0;

        cabecalhoDrag.addEventListener('mousedown', (e) => {
            if (e.target.id === 'btn-minimizar-janela' || e.target.id === 'btn-exportar-banco' || e.target.id === 'btn-saude-helper' || e.target.id === 'btn-sync-salvos' || e.target.id === 'btn-painel-compra') return;
            isDragging = true;
            offsetX = e.clientX - janela.offsetLeft;
            offsetY = e.clientY - janela.offsetTop;
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });

        function onMouseMove(e) {
            if (!isDragging) return;
            const maxLeft = Math.max(0, window.innerWidth - 60);
            const maxTop = Math.max(0, window.innerHeight - 40);
            janela.style.left = `${Math.min(maxLeft, Math.max(0, e.clientX - offsetX))}px`;
            janela.style.top = `${Math.min(maxTop, Math.max(0, e.clientY - offsetY))}px`;
            try { posicionarPainelCompra(); } catch (err) { /* painel acompanha, nunca trava o arrasto */ }
        }

        function onMouseUp() {
            isDragging = false;
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
            salvarPosicaoJanela();
        }

        let timerPos = null;
        function salvarPosicaoJanela() {
            if (janela.getAttribute('data-minimizado') === 'true') return;
            clearTimeout(timerPos);
            timerPos = setTimeout(() => {
                GM_setValue(CHAVE_POS_JANELA, {
                    top: janela.style.top,
                    left: janela.style.left,
                    width: janela.style.width,
                    height: janela.style.height
                });
            }, 200);
        }

        new ResizeObserver(() => {
            if (!janela.getAttribute('data-minimizado')) salvarPosicaoJanela();
            try { posicionarPainelCompra(); } catch (e) { /* painel acompanha o tamanho */ }
        }).observe(janela);

        document.getElementById('btn-exportar-banco').onclick = exportarBancoCompleto;
        document.getElementById('btn-sync-salvos').onclick = () => sincronizarSalvosAgora('botao');
        document.getElementById('btn-saude-helper').onclick = () => {
            const detalhe = document.getElementById('helper-saude-detalhes');
            if (!detalhe) return;
            const abrir = detalhe.style.display === 'none';
            detalhe.style.display = abrir ? 'block' : 'none';
            document.getElementById('btn-saude-helper').setAttribute('aria-expanded', abrir ? 'true' : 'false');
            SAUDE_HELPER.assinatura = ''; // força redesenho do detalhe
            atualizarIndicadorSaude();
        };
        atualizarIndicadorSaude();
        document.getElementById('helper-notif-barra').onclick = () => {
            notifHistoricoAberto = !notifHistoricoAberto;
            renderizarNotificacoes();
        };
        renderizarNotificacoes();

        let minimizado = false;
        document.getElementById('btn-minimizar-janela').onclick = () => {
            const conteudo = document.getElementById('janela-conteudo');
            const tabsMain = document.getElementById('janela-tabs-principais');
            const subTabs = document.getElementById('sub-tabs-container');
            minimizado = !minimizado;
            document.getElementById('btn-minimizar-janela').textContent = minimizado ? '+' : '⎯';

            if (minimizado) {
                janela.setAttribute('data-minimizado', 'true');
                conteudo.style.display = 'none';
                const detalheSaude = document.getElementById('helper-saude-detalhes');
                if (detalheSaude) detalheSaude.style.display = 'none';
                notifHistoricoAberto = false;
                renderizarNotificacoes();
                tabsMain.style.display = 'none';
                subTabs.style.display = 'none';
                janela.style.height = 'auto';
                janela.style.minHeight = '0px';
                janela.style.resize = 'none';
            } else {
                janela.removeAttribute('data-minimizado');
                conteudo.style.display = 'flex';
                tabsMain.style.display = 'flex';
                subTabs.style.display = 'flex';
                const pos = GM_getValue(CHAVE_POS_JANELA, { height: '540px' });
                janela.style.height = pos.height;
                janela.style.minHeight = '240px';
                janela.style.resize = 'both';
            }
            // Minimizar recolhe o painel de compra junto; restaurar
            // devolve conforme o estado lembrado (aberto/fechado).
            try { posicionarPainelCompra(); } catch (e) { /* acessório */ }
        };

        document.getElementById('tab-main-filtros').onclick = () => alternarAbaPrincipal('filtros');
        document.getElementById('tab-main-listas').onclick = () => alternarAbaPrincipal('listas');
        document.getElementById('tab-main-item').onclick = () => alternarAbaPrincipal('item');

        alternarAbaPrincipal(abaPrincipalInicial);
        executarModulo('painelCompra', 'painel de compra', inicializarPainelCompra);
    }

    function alternarAbaPrincipal(aba) {
        const janela = document.getElementById('janela-flutuante-mp');
        if (!janela) return;
        fecharPaineisExpansiveis();
        janela.setAttribute('data-aba-principal', aba);
        GM_setValue(CHAVE_ABA_PRINCIPAL, aba);

        const btnFiltros = document.getElementById('tab-main-filtros');
        const btnListas = document.getElementById('tab-main-listas');
        const btnItem = document.getElementById('tab-main-item');

        [btnFiltros, btnListas, btnItem].forEach(b => {
            if (b) {
                b.style.color = '#b0b3b8';
                b.style.borderBottomColor = 'transparent';
            }
        });

        if (aba === 'filtros' && btnFiltros) {
            btnFiltros.style.color = '#fff';
            btnFiltros.style.borderBottomColor = '#7c3aed';
        } else if (aba === 'listas' && btnListas) {
            btnListas.style.color = '#fff';
            btnListas.style.borderBottomColor = '#7c3aed';
        } else if (aba === 'item' && btnItem) {
            btnItem.style.color = '#fff';
            btnItem.style.borderBottomColor = '#7c3aed';
        }

        renderizarSubAbasBarra(aba);
    }

    function renderizarSubAbasBarra(abaPrincipal) {
        const subContainer = document.getElementById('sub-tabs-container');
        if (!subContainer) return;

        const estiloSub = 'flex: 1; background: #3a3b3c; color: #b0b3b8; border: none; padding: 4px; font-size: 10px; font-weight: bold; border-radius: 4px; cursor: pointer; text-align: center;';

        if (abaPrincipal === 'filtros') {
            const subAtual = obterSubAbaFiltros();
            subContainer.innerHTML = `
                <button id="sub-btn-palavras" style="${estiloSub}">Palavras</button>
                <button id="sub-btn-url" style="${estiloSub}">URL & Pesquisas</button>
            `;
            document.getElementById('sub-btn-palavras').onclick = () => alternarSubAba('filtros', 'palavras');
            document.getElementById('sub-btn-url').onclick = () => alternarSubAba('filtros', 'url');
            alternarSubAba('filtros', subAtual, true);
        } else if (abaPrincipal === 'listas') {
            const totalInteresse = Object.keys(obterNotas()).length;
            const totalOcultos = Object.keys(obterOcultos()).length;
            const subAtual = obterSubAbaListas();
            subContainer.innerHTML = `
                <button id="sub-btn-interesse" style="${estiloSub}">Interesse (${totalInteresse})</button>
                <button id="sub-btn-ocultos" style="${estiloSub}">Ocultos (${totalOcultos})</button>
                <button id="sub-btn-vendidos" style="${estiloSub}">Vendidos</button>
            `;
            document.getElementById('sub-btn-interesse').onclick = () => alternarSubAba('listas', 'interesse');
            document.getElementById('sub-btn-ocultos').onclick = () => alternarSubAba('listas', 'ocultos');
            document.getElementById('sub-btn-vendidos').onclick = () => alternarSubAba('listas', 'vendidos');
            alternarSubAba('listas', subAtual, true);
        } else {
            subContainer.innerHTML = '';
            renderizarConteudoJanela();
        }
    }

    function alternarSubAba(abaPrincipal, subAba, renderizar = true) {
        if (renderizar) fecharPaineisExpansiveis();
        if (abaPrincipal === 'filtros') {
            GM_setValue(CHAVE_SUB_ABA_FILTROS, subAba);
            ['palavras', 'url'].forEach(s => {
                const b = document.getElementById(`sub-btn-${s}`);
                if (b) {
                    b.style.background = s === subAba ? '#7c3aed' : '#3a3b3c';
                    b.style.color = s === subAba ? '#fff' : '#b0b3b8';
                }
            });
        } else if (abaPrincipal === 'listas') {
            GM_setValue(CHAVE_SUB_ABA_LISTAS, subAba);
            ['interesse', 'ocultos', 'vendidos'].forEach(s => {
                const b = document.getElementById(`sub-btn-${s}`);
                if (b) {
                    b.style.background = s === subAba ? (s === 'ocultos' ? '#e53935' : '#7c3aed') : '#3a3b3c';
                    b.style.color = s === subAba ? '#fff' : '#b0b3b8';
                }
            });
        }
        if (renderizar) renderizarConteudoJanela();
    }

    // =====================================================================
    // RENDERIZAÇÃO DAS ABAS E SUB-ABAS
    // =====================================================================
    let ultimaChaveRenderizada = null;
    // v0.57.26: posição de rolagem guardada por aba/sub-aba e grupos
    // abertos lembrados entre redesenhos. Antes, qualquer redesenho da
    // lista (atualizar item, mover, excluir, sincronizar) recriava os
    // grupos fechados: a altura colapsava, o scrollTop era limitado ao
    // novo máximo (quase zero) e a rolagem "não ia abaixo" de onde o
    // Pedro estava — ele tinha que reabrir o grupo e descer tudo de novo.
    const scrollPorChave = {};
    const gruposAbertos = new Set();

    // v0.57.33: contadores das sub-abas moram fora do conteúdo;
    // sem isto, gelar mudava a lista mas Interesse (67) só
    // atualizava ao trocar de aba ou recarregar a página.
    function atualizarContadoresSubAbas() {
        const btnI = document.getElementById('sub-btn-interesse');
        const btnO = document.getElementById('sub-btn-ocultos');
        if (btnI) btnI.textContent = `Interesse (${Object.keys(obterNotas()).length})`;
        if (btnO) btnO.textContent = `Ocultos (${Object.keys(obterOcultos()).length})`;
    }
    // v0.57.35 (pedido dele com print da v0.57.34): mover pra lista
    // NÃO expande o grupo destino nem rola a lista — só feedback
    // visual mínimo: notificação na barra, contador do grupo
    // atualizando e card saindo da lista atual. O redesenho em tempo
    // real continua (contadores junto, rolagem/grupos abertos
    // preservados pelo renderizarConteudoJanela), mas grupo destino
    // nasce/continua FECHADO, a menos que já estivesse aberto
    // manualmente. Reverte o "grupo nasce aberto" da v0.57.33/34.
    // v0.57.43: contadores na hora; redesenho da lista inteira
    // coalescido (rajada de cliques = um redesenho só, ~150ms após
    // o último). Grupo destino continua sem expandir e rolagem/
    // grupos abertos são preservados pelo renderizarConteudoJanela.
    let redesenhoListaTimer = null;
    function redesenharAposAcaoLista() {
        atualizarContadoresSubAbas();
        clearTimeout(redesenhoListaTimer);
        redesenhoListaTimer = setTimeout(() => {
            redesenhoListaTimer = null;
            renderizarConteudoJanela();
            atualizarContadoresSubAbas();
        }, 150);
    }
    function redesenharAposEmContato() { redesenharAposAcaoLista(); }
    function redesenharAposGelada() { redesenharAposAcaoLista(); }
    // Feedback imediato no clique: o card da lista some já, sem
    // esperar o redesenho coalescido.
    function removerCardListaDoBotao(btn) {
        try {
            const card = btn && btn.closest && btn.closest('.fb-mp-card-lista');
            if (card) card.remove();
        } catch (e) { /* redesenho cobre */ }
    }

    function renderizarConteudoJanela() {
        const janela = document.getElementById('janela-flutuante-mp');
        const conteudo = document.getElementById('janela-conteudo');
        if (!janela || !conteudo) return;

        const abaPrincipal = janela.getAttribute('data-aba-principal');
        let subAba = '';
        if (abaPrincipal === 'filtros') subAba = obterSubAbaFiltros();
        else if (abaPrincipal === 'listas') subAba = obterSubAbaListas();
        else subAba = 'aberto';

        const chaveAtual = `${abaPrincipal}_${subAba}`;
        if (ultimaChaveRenderizada) scrollPorChave[ultimaChaveRenderizada] = conteudo.scrollTop;
        const scroll = scrollPorChave[chaveAtual] || 0;

        const moduloRender = abaPrincipal === 'filtros' ? ['filtrosUi', 'aba Filtros']
            : abaPrincipal === 'listas' ? ['listas', 'aba Listas']
            : ['itemAberto', 'aba Item Aberto'];
        executarModulo(moduloRender[0], moduloRender[1], () => {
            if (abaPrincipal === 'filtros') renderizarSubAbaFiltros(subAba, conteudo);
            else if (abaPrincipal === 'listas') renderizarSubAbaListas(subAba, conteudo);
            else renderizarAbaAberto(conteudo);
        }, { fallback: undefined });
        if (moduloSaude(moduloRender[0], moduloRender[1]).desligado && !conteudo.innerHTML) {
            conteudo.innerHTML = '<p style="color:#f5c542;font-size:11px;">⚠️ Esta aba foi desligada nesta sessão após erros repetidos. As outras abas e os filtros da grade seguem funcionando. Recarregue a página pra tentar de novo.</p>';
        }

        ultimaChaveRenderizada = chaveAtual;
        atualizarContadoresSubAbas();
        ligarFallbackImagens(conteudo);
        if (scroll) {
            conteudo.scrollTop = scroll;
            // Segunda passada no frame seguinte: se alguma imagem/layout
            // ainda estava assentando, a posição não fica limitada a um
            // scrollHeight momentaneamente menor.
            requestAnimationFrame(() => {
                if (ultimaChaveRenderizada === chaveAtual) conteudo.scrollTop = scroll;
            });
        }
    }

    function renderizarSePossivel() {
        const janela = document.getElementById('janela-flutuante-mp');
        const ativo = document.activeElement;
        if (janela && ativo && janela.contains(ativo) && /^(INPUT|TEXTAREA|SELECT)$/.test(ativo.tagName)) return;
        if (progressoLote.ativo) return; // Evita redesenhar a janela e resetar o botão enquanto o lote roda
        renderizarConteudoJanela();
    }

    const ESTILO_INPUT_URL = 'padding: 4px; background: #3a3b3c; border: 1px solid #3e4042; color: #fff; border-radius: 4px;';

    function renderizarSubAbaFiltros(subAba, conteudo) {
        if (subAba === 'palavras') {
            const ativo = obterFiltroAtivo();
            const filtros = obterFiltrosNomeados();
            const nomes = Object.keys(filtros).sort((a, b) => a.localeCompare(b, 'pt-BR'));
            let nomeAtual = GM_getValue(CHAVE_FILTRO_NOME_ATUAL, '');
            if (!filtros[nomeAtual]) nomeAtual = '';
            const estBtn = 'background: #3a3b3c; color: #fff; border: 1px solid #3e4042; padding: 5px 6px; font-size: 10px; font-weight: bold; border-radius: 4px; cursor: pointer;';

            conteudo.innerHTML = `
                <button id="btn-toggle-filtro" style="background: ${ativo ? '#2e7d32' : '#6b6e72'}; color: #fff; border: none; padding: 7px; font-size: 11px; font-weight: bold; border-radius: 4px; cursor: pointer;">${ativo ? '🟢 Filtro de termos ATIVO (clique p/ desativar)' : '⚪ Filtro de termos DESATIVADO (clique p/ ativar)'}</button>
                <div style="background: #1c1e21; border: 1px solid #3e4042; border-radius: 6px; padding: 6px; display: flex; flex-direction: column; gap: 5px;">
                    <div style="font-size: 11px; font-weight: bold; color: #7c3aed;">💾 Filtros salvos</div>
                    <select id="sel-filtro-nomeado" style="padding: 4px; background: #3a3b3c; border: 1px solid #3e4042; color: #fff; border-radius: 4px; font-size: 11px;">
                        <option value="">— nenhum selecionado —</option>
                        ${nomes.map(n => `<option value="${esc(n)}" ${n === nomeAtual ? 'selected' : ''}>${esc(n)} (${parseExcludeTerms(filtros[n]).length})</option>`).join('')}
                    </select>
                    <div style="display: flex; gap: 4px; flex-wrap: wrap;">
                        <button id="btn-filtro-salvar" style="${estBtn} flex: 1;" title="Salva no filtro selecionado (ou cria um novo)">💾 Salvar</button>
                        <button id="btn-filtro-novo" style="${estBtn} flex: 1;" title="Salvar os termos atuais com um novo nome">➕ Novo</button>
                        <button id="btn-filtro-renomear" style="${estBtn}" title="Renomear">✏️</button>
                        <button id="btn-filtro-excluir" style="${estBtn} background: #e53935;" title="Excluir">🗑️</button>
                    </div>
                </div>
                <label style="font-size: 11px; font-weight: bold;">Ocultar termos (um por linha)${nomeAtual ? ` — <span style="color:#7c3aed">${esc(nomeAtual)}</span>` : ''}:</label>
                <textarea id="input-termos-exclusao" placeholder="Ex:\ncarcaça\nboleto\ncaixa" style="flex-grow: 1; padding: 8px; border-radius: 6px; border: 1px solid #3e4042; background: #3a3b3c; color: #fff; outline: none; font-size: 12px; resize: none; font-family: inherit; min-height: 110px;">${esc(obterTermosSalvos())}</textarea>
                <div style="display: flex; gap: 4px;">
                    <button id="btn-filtro-exp-txt" style="${estBtn} flex: 1;" title="Baixa os termos atuais, um por linha">📤 Exportar atual (.txt)</button>
                    <button id="btn-filtro-exp-todos" style="${estBtn} flex: 1;" title="Baixa todos os filtros salvos">📦 Todos (.json)</button>
                </div>
                <label style="font-size: 11px; display: flex; align-items: center; gap: 6px; cursor: pointer;" title="Oculta o cabeçalho 'Resultados um pouco mais distantes do que você selecionou' e todos os anúncios abaixo dele">
                    <input type="checkbox" id="chk-ocultar-distantes" ${obterOcultarDistantes() ? 'checked' : ''}>
                    Ocultar resultados distantes (fora da área)
                </label>
                <span id="status-filtro-termos" style="font-size: 11px; color: #b0b3b8;">${ativo ? 'Pronto' : 'Filtro desativado'}</span>
            `;

            const chkDistantes = document.getElementById('chk-ocultar-distantes');
            if (chkDistantes) chkDistantes.onchange = () => {
                GM_setValue(CHAVE_OCULTAR_DISTANTES, !!chkDistantes.checked);
                processarAnuncios();
            };

            const input = document.getElementById('input-termos-exclusao');
            ['keydown', 'keyup', 'keypress'].forEach(ev => input.addEventListener(ev, e => e.stopPropagation()));
            let filterTimer;
            input.addEventListener('input', () => {
                document.getElementById('status-filtro-termos').innerText = 'Processando...';
                GM_setValue(CHAVE_TERMOS, input.value);
                clearTimeout(filterTimer);
                filterTimer = setTimeout(processarAnuncios, 150);
            });

            const baixarArquivo = (nome, texto, tipo) => {
                const blob = new Blob([texto], { type: tipo + ';charset=utf-8' });
                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = nome;
                document.body.appendChild(a);
                a.click();
                setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
            };
            const nomeArquivo = (s) => (s || 'filtro').replace(/[\\/:*?"<>|]+/g, '_').trim() || 'filtro';
            const termosAtuais = () => input.value.split(/[\n,]+/).map(t => t.trim()).filter(Boolean);

            document.getElementById('btn-toggle-filtro').onclick = () => {
                GM_setValue(CHAVE_FILTRO_ATIVO, !obterFiltroAtivo());
                renderizarConteudoJanela();
                processarAnuncios();
            };

            document.getElementById('sel-filtro-nomeado').onchange = (e) => {
                const nome = e.target.value;
                GM_setValue(CHAVE_FILTRO_NOME_ATUAL, nome);
                if (nome && filtros[nome] !== undefined) GM_setValue(CHAVE_TERMOS, filtros[nome]);
                renderizarConteudoJanela();
                processarAnuncios();
            };

            const salvarComo = (nome) => {
                const f = obterFiltrosNomeados();
                f[nome] = input.value;
                GM_setValue(CHAVE_FILTROS_NOMEADOS, f);
                GM_setValue(CHAVE_TERMOS, input.value);
                GM_setValue(CHAVE_FILTRO_NOME_ATUAL, nome);
                notificar(`Filtro "${nome}" salvo.`, 'sucesso');
                renderizarConteudoJanela();
            };

            document.getElementById('btn-filtro-salvar').onclick = () => {
                if (nomeAtual) return salvarComo(nomeAtual);
                const nome = (prompt('Nome do filtro (ex: iphones, computadores):', '') || '').trim();
                if (nome) salvarComo(nome);
            };

            document.getElementById('btn-filtro-novo').onclick = () => {
                const nome = (prompt('Nome do novo filtro:', '') || '').trim();
                if (!nome) return;
                if (filtros[nome] !== undefined && !confirm(`Já existe "${nome}". Sobrescrever?`)) return;
                salvarComo(nome);
            };

            document.getElementById('btn-filtro-renomear').onclick = () => {
                if (!nomeAtual) return mostrarToast('Selecione um filtro salvo.');
                const novo = (prompt('Novo nome:', nomeAtual) || '').trim();
                if (!novo || novo === nomeAtual) return;
                if (filtros[novo] !== undefined && !confirm(`Já existe "${novo}". Sobrescrever?`)) return;
                const f = obterFiltrosNomeados();
                f[novo] = f[nomeAtual];
                delete f[nomeAtual];
                GM_setValue(CHAVE_FILTROS_NOMEADOS, f);
                GM_setValue(CHAVE_FILTRO_NOME_ATUAL, novo);
                notificar(`Filtro renomeado: "${nomeAtual}" → "${novo}".`, 'sucesso');
                renderizarConteudoJanela();
            };

            document.getElementById('btn-filtro-excluir').onclick = () => {
                if (!nomeAtual) return mostrarToast('Selecione um filtro salvo.');
                if (!confirm(`Excluir o filtro "${nomeAtual}"? (Os termos na caixa são mantidos.)`)) return;
                const f = obterFiltrosNomeados();
                delete f[nomeAtual];
                GM_setValue(CHAVE_FILTROS_NOMEADOS, f);
                GM_setValue(CHAVE_FILTRO_NOME_ATUAL, '');
                notificar(`Filtro "${nomeAtual}" excluído.`, 'info');
                renderizarConteudoJanela();
            };

            document.getElementById('btn-filtro-exp-txt').onclick = () => {
                const t = termosAtuais();
                if (!t.length) return mostrarToast('Nenhum termo para exportar.');
                baixarArquivo(`${nomeArquivo(nomeAtual)}.txt`, t.join('\n') + '\n', 'text/plain');
                notificar(`Termos exportados: ${t.length} termo(s) em ${nomeArquivo(nomeAtual)}.txt`, 'sucesso');
            };

            document.getElementById('btn-filtro-exp-todos').onclick = () => {
                const f = obterFiltrosNomeados();
                if (!Object.keys(f).length) return mostrarToast('Nenhum filtro salvo.');
                const saida = {};
                Object.keys(f).forEach(n => { saida[n] = f[n].split(/[\n,]+/).map(t => t.trim()).filter(Boolean); });
                baixarArquivo('filtros-marketplace.json', JSON.stringify(saida, null, 2), 'application/json');
                notificar(`Filtros exportados: ${Object.keys(saida).length} filtro(s) em filtros-marketplace.json`, 'sucesso');
            };

        } else if (subAba === 'url') {
            const urlParams = new URLSearchParams(window.location.search);
            const queryP = urlParams.get('query') || '';
            const minP = urlParams.get('minPrice') || '';
            const maxP = urlParams.get('maxPrice') || '';
            const days = urlParams.get('daysSinceListed') || '';
            const sort = urlParams.get('sortBy') || 'creation_time_descend';

            const pesquisasSalvas = obterPesquisasSalvas();
            const chavesPesquisas = Object.keys(pesquisasSalvas);

            let htmlPesquisasSalvas = '';
            if (chavesPesquisas.length > 0) {
                htmlPesquisasSalvas = `
                    <div style="background: #1c1e21; border: 1px solid #3e4042; border-radius: 6px; padding: 6px; margin-bottom: 8px;">
                        <div style="font-size: 11px; font-weight: bold; color: #7c3aed; margin-bottom: 4px;">💾 Pesquisas Salvas:</div>
                        <div style="display: flex; flex-direction: column; gap: 4px; max-height: 120px; overflow-y: auto;">
                            ${chavesPesquisas.map(nome => `
                                <div style="display: flex; align-items: center; justify-content: space-between; background: #242526; padding: 4px; border-radius: 4px; border: 1px solid #3e4042;">
                                    <span style="font-size: 11px; color: #e4e6eb; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 140px;" title="${esc(nome)}">${esc(nome)}</span>
                                    <div style="display: flex; gap: 4px;">
                                        <button class="btn-carregar-pesquisa" data-nome="${esc(nome)}" style="background: #7c3aed; color: #fff; border: none; padding: 2px 5px; border-radius: 3px; font-size: 9px; cursor: pointer;" title="Carregar">📂</button>
                                        <button class="btn-editar-pesquisa" data-nome="${esc(nome)}" style="background: #3a3b3c; color: #fff; border: none; padding: 2px 5px; border-radius: 3px; font-size: 9px; cursor: pointer;" title="Renomear">✏️</button>
                                        <button class="btn-excluir-pesquisa" data-nome="${esc(nome)}" style="background: #e53935; color: #fff; border: none; padding: 2px 5px; border-radius: 3px; font-size: 9px; cursor: pointer;" title="Excluir">🗑️</button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }

            conteudo.innerHTML = `
                ${htmlPesquisasSalvas}
                <div style="display: flex; flex-direction: column; gap: 6px; font-size: 11px;">
                    <label>Pesquisa / Termo (query):</label>
                    <input type="text" id="url-query" value="${esc(queryP)}" placeholder="Ex: iphone" style="${ESTILO_INPUT_URL}">

                    <label>Preço Mínimo (R$):</label>
                    <input type="number" id="url-min-price" value="${esc(minP)}" placeholder="Ex: 49" style="${ESTILO_INPUT_URL}">

                    <label>Preço Máximo (R$):</label>
                    <input type="number" id="url-max-price" value="${esc(maxP)}" placeholder="Ex: 400" style="${ESTILO_INPUT_URL}">

                    <label>Dias de Publicado:</label>
                    <input type="number" id="url-days" value="${esc(days)}" placeholder="Ex: 2" style="${ESTILO_INPUT_URL}">

                    <label>Ordenar por:</label>
                    <select id="url-sort" style="${ESTILO_INPUT_URL}">
                        <option value="creation_time_descend" ${sort === 'creation_time_descend' ? 'selected' : ''}>Mais Recentes</option>
                        <option value="price_ascend" ${sort === 'price_ascend' ? 'selected' : ''}>Menor Preço</option>
                        <option value="price_descend" ${sort === 'price_descend' ? 'selected' : ''}>Maior Preço</option>
                        <option value="best_match" ${sort === 'best_match' ? 'selected' : ''}>Relevância</option>
                    </select>

                    <div style="display: flex; gap: 4px; margin-top: 4px;">
                        <button id="btn-aplicar-url" style="flex: 2; background: #7c3aed; color: #fff; border: none; padding: 8px; font-weight: bold; border-radius: 4px; cursor: pointer;">Aplicar na URL</button>
                        <button id="btn-salvar-pesquisa" style="flex: 1; background: #3a3b3c; color: #fff; border: 1px solid #3e4042; padding: 8px; font-weight: bold; border-radius: 4px; cursor: pointer;" title="Salvar Pesquisa Atual">💾 Salvar</button>
                    </div>
                </div>
            `;

            const obterParamsAtuaisObj = () => ({
                query: document.getElementById('url-query').value.trim(),
                minPrice: document.getElementById('url-min-price').value.trim(),
                maxPrice: document.getElementById('url-max-price').value.trim(),
                days: document.getElementById('url-days').value.trim(),
                sort: document.getElementById('url-sort').value
            });

            const aplicar = () => {
                let currentPath = window.location.pathname;
                if (!currentPath.includes('/search')) currentPath = '/marketplace/fortaleza/search';
                const params = new URLSearchParams();
                const obj = obterParamsAtuaisObj();

                if (obj.query) params.set('query', obj.query);
                if (obj.minPrice) params.set('minPrice', obj.minPrice);
                if (obj.maxPrice) params.set('maxPrice', obj.maxPrice);
                if (obj.days) params.set('daysSinceListed', obj.days);
                if (obj.sort) params.set('sortBy', obj.sort);
                params.set('exact', 'false');

                window.location.href = `${currentPath}?${params.toString()}`;
            };

            conteudo.querySelectorAll('input, select').forEach(el => {
                el.addEventListener('keydown', (e) => {
                    e.stopPropagation();
                    if (e.key === 'Enter') aplicar();
                });
                ['keyup', 'keypress'].forEach(ev => el.addEventListener(ev, e => e.stopPropagation()));
            });

            document.getElementById('btn-aplicar-url').onclick = aplicar;

            document.getElementById('btn-salvar-pesquisa').onclick = () => {
                const obj = obterParamsAtuaisObj();
                const nomeSugerido = obj.query || 'Pesquisa sem termo';
                const nome = prompt('Digite um nome para salvar esta pesquisa:', nomeSugerido);
                if (nome && nome.trim() !== '') {
                    const salvos = obterPesquisasSalvas();
                    salvos[nome.trim()] = obj;
                    GM_setValue(CHAVE_PESQUISAS_SALVAS, salvos);
                    notificar(`Pesquisa "${nome.trim()}" salva.`, 'sucesso');
                    renderizarConteudoJanela();
                }
            };

            conteudo.querySelectorAll('.btn-carregar-pesquisa').forEach(btn => {
                btn.onclick = (e) => {
                    const nome = e.currentTarget.getAttribute('data-nome');
                    const salvos = obterPesquisasSalvas();
                    const p = salvos[nome];
                    if (p) {
                        document.getElementById('url-query').value = p.query || '';
                        document.getElementById('url-min-price').value = p.minPrice || '';
                        document.getElementById('url-max-price').value = p.maxPrice || '';
                        document.getElementById('url-days').value = p.days || '';
                        document.getElementById('url-sort').value = p.sort || 'creation_time_descend';
                    }
                };
            });

            conteudo.querySelectorAll('.btn-editar-pesquisa').forEach(btn => {
                btn.onclick = (e) => {
                    const nomeAntigo = e.currentTarget.getAttribute('data-nome');
                    const novoNome = prompt('Renomear pesquisa salva:', nomeAntigo);
                    if (novoNome && novoNome.trim() !== '' && novoNome !== nomeAntigo) {
                        const salvos = obterPesquisasSalvas();
                        salvos[novoNome.trim()] = salvos[nomeAntigo];
                        delete salvos[nomeAntigo];
                        GM_setValue(CHAVE_PESQUISAS_SALVAS, salvos);
                        renderizarConteudoJanela();
                    }
                };
            });

            conteudo.querySelectorAll('.btn-excluir-pesquisa').forEach(btn => {
                btn.onclick = (e) => {
                    const nome = e.currentTarget.getAttribute('data-nome');
                    if (confirm(`Deseja excluir a pesquisa salva "${nome}"?`)) {
                        const salvos = obterPesquisasSalvas();
                        delete salvos[nome];
                        GM_setValue(CHAVE_PESQUISAS_SALVAS, salvos);
                        notificar(`Pesquisa salva "${nome}" excluída.`, 'info');
                        renderizarConteudoJanela();
                    }
                };
            });
        }
    }

    function renderizarSubAbaListas(subAba, conteudo) {
        if (subAba === 'interesse') {
            renderizarGerenciadorLista(conteudo, false);
        } else if (subAba === 'ocultos') {
            renderizarGerenciadorLista(conteudo, true);
        } else if (subAba === 'vendidos') {
            renderizarSubAbaVendidos(conteudo);
        }
    }

    let destinosListaAtuais = [];

    // v0.57.41: filtro de status da casa (Listas → Interesse) e seleção
    // do lote. Mover troca status sem sair do grupo de modelo, sem
    // expandir grupo; redesenho preserva scroll/grupos abertos.
    const FILTROS_STATUS_LISTA = [
        ['todos', 'Todos'], ['interesse', 'Interesse'],
        ['contato', '💬 Em contato'], ['gelada', '🧊 Gelada'],
        ['vendidos', 'Vendidos'], ['excluidos', 'Excluídos']
    ];
    const selecionadosLote = new Set();
    function filtroStatusAtual() {
        const salvo = GM_getValue(CHAVE_FILTRO_STATUS_LISTA, 'todos');
        return FILTROS_STATUS_LISTA.some(([id]) => id === salvo) ? salvo : 'todos';
    }
    function atualizarBarraLote(conteudo) {
        const span = conteudo.querySelector('#lote-status-contagem');
        if (span) span.textContent = `${selecionadosLote.size} selecionado(s)`;
        conteudo.querySelectorAll('.btn-lote-destino').forEach(btn => {
            btn.disabled = selecionadosLote.size === 0;
            btn.style.opacity = selecionadosLote.size === 0 ? '0.45' : '1';
        });
    }

    function renderizarGerenciadorLista(conteudo, isOculto = false) {
        try { migrarStatusCasa(); } catch (e) { /* migração nunca trava a lista */ }
        const log = isOculto ? GM_getValue(CHAVE_ULTIMO_LOG_OCULTOS, null) : GM_getValue(CHAVE_ULTIMO_LOG_INTERESSE, null);
        const btnIdUpdate = isOculto ? 'btn-update-sub-ocultos' : 'btn-update-sub-interesse';
        const modoGradeEspecifico = GM_getValue(CHAVE_MODO_GRADE_ESPECIFICO, null);
        const exibindoEstaNaGrade = modoGradeEspecifico === (isOculto ? 'ocultos' : 'interesse');
        const casaDict = obterNotas();
        const contadores = contadoresStatusCasa(casaDict);
        const filtro = isOculto ? 'todos' : filtroStatusAtual();
        const filtroAglomerado = ['contato', 'gelada', 'vendidos', 'excluidos'].includes(filtro);

        const htmlLog = log ? `
            <div title="Última atualização desta lista" style="font-size: 10px; color: #8a8d91; padding: 0 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">📊 ${log.dataHora} · ${log.total} checados · ${log.excluidos} excluído(s) · ${log.vendidos} vendido(s) · ${log.alteradosPreco} preço(s) alterado(s)${log.incertos ? ` · ${log.incertos} sem confirmação` : ''}</div>
        ` : '';
        const htmlFiltroStatus = isOculto ? '' : `
            <div style="display: flex; flex-wrap: wrap; gap: 3px; margin-bottom: 4px;">
                ${FILTROS_STATUS_LISTA.map(([id, rotulo]) => `
                    <button class="btn-filtro-status" data-filtro-status="${id}" style="flex: 1 1 auto; background: ${filtro === id ? (id === 'contato' ? '#128C7E' : id === 'gelada' ? '#0369a1' : '#7c3aed') : '#3a3b3c'}; color: #fff; border: 1px solid ${filtro === id ? '#fff' : '#3e4042'}; padding: 4px 5px; font-size: 10px; font-weight: bold; border-radius: 4px; cursor: pointer; white-space: nowrap;">${rotulo} (${contadores[id]})</button>
                `).join('')}
            </div>
            ${filtroAglomerado ? `
            <div style="display: flex; flex-wrap: wrap; gap: 3px; align-items: center; margin-bottom: 4px; background: #1c1e21; border: 1px solid #3e4042; border-radius: 4px; padding: 4px;">
                <span id="lote-status-contagem" style="font-size: 10px; color: #b0b3b8;">${selecionadosLote.size} selecionado(s)</span>
                <span style="font-size: 10px; color: #b0b3b8;">mover selecionados pra:</span>
                <button class="btn-lote-destino" data-destino="interesse" style="background: #7c3aed; color: #fff; border: none; padding: 3px 6px; font-size: 10px; font-weight: bold; border-radius: 4px; cursor: pointer;">Interesse</button>
                <button class="btn-lote-destino" data-destino="contato" style="background: #128C7E; color: #fff; border: none; padding: 3px 6px; font-size: 10px; font-weight: bold; border-radius: 4px; cursor: pointer;">💬</button>
                <button class="btn-lote-destino" data-destino="gelada" style="background: #0369a1; color: #fff; border: none; padding: 3px 6px; font-size: 10px; font-weight: bold; border-radius: 4px; cursor: pointer;">🧊</button>
                <button class="btn-lote-destino" data-destino="ocultos" style="background: #ff9800; color: #fff; border: none; padding: 3px 6px; font-size: 10px; font-weight: bold; border-radius: 4px; cursor: pointer;">Ocultos</button>
            </div>` : ''}
        `;

        conteudo.innerHTML = `
            <div style="display: flex; gap: 4px; margin-bottom: 4px;">
                <button id="${btnIdUpdate}" style="flex: 2; background: ${!isOculto && pedidoVerificacaoPendente ? '#b45309' : '#7c3aed'}; color: #fff; border: none; padding: 6px; font-size: 11px; font-weight: bold; border-radius: 4px; cursor: pointer;" ${progressoLote.ativo ? 'disabled' : ''}>${isOculto ? '🔄 Atualizar Ocultos' : (pedidoVerificacaoPendente ? `📱 Verificar salvos (${contadores.todos}) (pedido do celular)` : `🔄 Verificar salvos (${contadores.todos})`)}</button>
                <button id="btn-grade-${isOculto ? 'ocultos' : 'interesse'}" style="flex: 3; background: ${exibindoEstaNaGrade ? '#f57c00' : '#3a3b3c'}; color: #fff; border: 1px solid #3e4042; padding: 6px; font-size: 11px; font-weight: bold; border-radius: 4px; cursor: pointer;" title="Exibir esta lista específica na grade principal">🖥️ ${exibindoEstaNaGrade ? 'Grade Filtrada Ativa' : 'Exibir na Grade'}</button>
            </div>
            <button id="btn-limpar-miniaturas-${isOculto ? 'ocultos' : 'interesse'}" style="width: 100%; background: #3a3b3c; color: #e4e6eb; border: 1px solid #3e4042; padding: 6px; font-size: 11px; border-radius: 4px; cursor: pointer; margin-bottom: 4px;" title="Limpa agora o cache local e tira a foto dos cards de vendidos, excluídos, ocultos e gelados. A sincronização já faz isso sozinha. Não apaga anúncio, observação, status nem histórico.">🧹 Limpar miniaturas (vendidos/excluídos/ocultos/gelados)</button>
            ${htmlFiltroStatus}
            ${htmlLog}
            <div id="container-grupos-sublista"></div>
        `;

        document.getElementById(btnIdUpdate).onclick = () => {
            if (isOculto) atualizarSubListaOcultos();
            else atualizarSubListaInteresse();
        };
        document.getElementById(`btn-limpar-miniaturas-${isOculto ? 'ocultos' : 'interesse'}`).onclick = () => limparMiniaturasEncerrados();
        document.getElementById(`btn-grade-${isOculto ? 'ocultos' : 'interesse'}`).onclick = () => {
            const atual = GM_getValue(CHAVE_MODO_GRADE_ESPECIFICO, null);
            const alvo = isOculto ? 'ocultos' : 'interesse';
            GM_setValue(CHAVE_MODO_GRADE_ESPECIFICO, atual === alvo ? null : alvo);
            renderizarConteudoJanela();
            processarAnuncios();
        };

        const containerGrupos = document.getElementById('container-grupos-sublista');
        const urlAberta = extrairUrlAberto();
        const entradas = obtainingData(isOculto ? obterOcultos() : casaDict);
        destinosListaAtuais = agruparCasaPorModelo(
            entradas.filter(e => !e.item.indisponivel), false).map(g => g.nome);

        if (isOculto) {
            if (entradas.length === 0) {
                containerGrupos.innerHTML = '<p style="text-align: center; color: #b0b3b8; font-size: 12px; margin-top: 15px;">Nenhum item ocultado.</p>';
                vincularEventosGeral(conteudo, isOculto);
                return;
            }
            const vendidos = filtrarCasaPorStatus(entradas, 'vendidos');
            const excluidos = filtrarCasaPorStatus(entradas, 'excluidos');
            if (vendidos.length) renderizarGrupoDetalhes(containerGrupos, '🛑 ANÚNCIOS VENDIDOS', vendidos, '#2a1515', '#ff5252', '#b71c1c', urlAberta, isOculto);
            if (excluidos.length) renderizarGrupoDetalhes(containerGrupos, '🗑️ EXCLUÍDOS / PAUSADOS', excluidos, '#211c1c', '#ffb74d', '#e65100', urlAberta, isOculto);
            agruparCasaPorModelo(entradas.filter(e => !e.item.indisponivel), false).forEach(grupo => {
                renderizarGrupoDetalhes(containerGrupos, `🔍 ${grupo.nome}`, grupo.itens, '#1c1e21', '#7c3aed', '#c62828', urlAberta, isOculto, true);
            });
            vincularEventosGeral(conteudo, isOculto);
            return;
        }

        if (entradas.length === 0) {
            containerGrupos.innerHTML = '<p style="text-align: center; color: #b0b3b8; font-size: 12px; margin-top: 15px;">Nenhum item de interesse.</p>';
            vincularEventosGeral(conteudo, isOculto);
            return;
        }
        const opcoesCard = { filtroStatus: filtro, mostrarCheckbox: filtroAglomerado };
        if (filtroAglomerado) {
            // Aglomerado de todos os modelos, agrupado por modelo dentro,
            // statusEm mais antigo primeiro.
            const filtradas = filtrarCasaPorStatus(entradas, filtro);
            if (!filtradas.length) {
                containerGrupos.innerHTML = `<p style="text-align: center; color: #b0b3b8; font-size: 12px; margin-top: 15px;">Nenhum anúncio neste filtro.</p>`;
            }
            const corFiltro = filtro === 'contato' ? '#25D366' : filtro === 'gelada' ? '#7dd3fc'
                : filtro === 'vendidos' ? '#ff5252' : '#ffb74d';
            const bgFiltro = filtro === 'contato' ? '#0b2e1f' : filtro === 'gelada' ? '#10222e' : '#1c1e21';
            agruparCasaPorModelo(filtradas, true).forEach(grupo => {
                renderizarGrupoDetalhes(containerGrupos, `🔍 ${grupo.nome}`, grupo.itens,
                    bgFiltro, corFiltro, '#c62828', urlAberta, isOculto, false, null, opcoesCard);
            });
        } else {
            // Todos/Interesse: grupos por modelo como hoje (GERAL genuíno
            // por último), vendidos/excluídos nos grupos próprios no topo,
            // tag de status visível no card.
            const noFiltro = (e) => filtro === 'todos' || statusCasaDe(e.item) === 'interesse';
            const vendidos = filtrarCasaPorStatus(entradas, 'vendidos').filter(noFiltro);
            const excluidos = filtrarCasaPorStatus(entradas, 'excluidos').filter(noFiltro);
            if (vendidos.length) renderizarGrupoDetalhes(containerGrupos, '🛑 ANÚNCIOS VENDIDOS', vendidos, '#2a1515', '#ff5252', '#b71c1c', urlAberta, isOculto, false, null, opcoesCard);
            if (excluidos.length) renderizarGrupoDetalhes(containerGrupos, '🗑️ EXCLUÍDOS / PAUSADOS', excluidos, '#211c1c', '#ffb74d', '#e65100', urlAberta, isOculto, false, null, opcoesCard);
            agruparCasaPorModelo(entradas.filter(e => !e.item.indisponivel && noFiltro(e)), false).forEach(grupo => {
                renderizarGrupoDetalhes(containerGrupos, `🔍 ${grupo.nome}`, grupo.itens, '#1c1e21', '#7c3aed', '#c62828', urlAberta, isOculto, true, null, opcoesCard);
            });
        }
        vincularEventosGeral(conteudo, isOculto);
        atualizarBarraLote(conteudo);
    }

    function renderizarGrupoDetalhes(containerPai, nomeGrupo, itens, bgCor, corTexto, corBtnExcluir, urlAberta, isOculto, permiteRenomear = false, listaGrupo = null, opcoesCard = null) {
        const lista = listaGrupo || (isOculto ? 'ocultos' : 'interesse');
        const grupoDiv = document.createElement('details');
        grupoDiv.style.cssText = `background: ${bgCor}; border-radius: 6px; border: 1px solid ${corTexto}; padding: 4px; margin-bottom: 6px;`;
        const chaveGrupo = `${lista}|${(opcoesCard && opcoesCard.filtroStatus) || ''}|${nomeGrupo}`;
        grupoDiv.open = gruposAbertos.has(chaveGrupo);
        grupoDiv.addEventListener('toggle', () => {
            if (grupoDiv.open) gruposAbertos.add(chaveGrupo);
            else gruposAbertos.delete(chaveGrupo);
        });
        const summary = document.createElement('summary');
        summary.style.cssText = `font-size: 11px; font-weight: bold; color: ${corTexto}; cursor: pointer; padding: 4px; outline: none; user-select: none; display: flex; justify-content: space-between; align-items: center;`;
        const spanNome = document.createElement('span');
        spanNome.innerText = `${nomeGrupo} (${itens.length})`;
        const divBotoesGrupo = document.createElement('div');
        divBotoesGrupo.style.cssText = 'display: flex; gap: 4px; align-items: center;';
        const btnExcluirTudo = document.createElement('button');
        btnExcluirTudo.innerText = '🗑️ Excluir tudo';
        btnEditarnovoEstilo(btnExcluirTudo);
        btnExcluirTudo.style.background = corBtnExcluir;
        btnExcluirTudo.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (confirm(`Excluir permanentemente todos os ${itens.length} itens de "${nomeGrupo}"?`)) {
                const dict = isOculto ? obterOcultos() : obterNotas();
                itens.forEach(({ url }) => delete dict[url]);
                GM_setValue(isOculto ? CHAVE_OCULTOS : CHAVE_NOTAS, dict);
                itens.forEach(({ url }) => selecionadosLote.delete(url));
                sincronizarBanco();
                notificar(`Excluídos ${itens.length} itens de "${nomeGrupo}".`, 'info');
                renderizarConteudoJanela();
                processarAnuncios();
            }
        };
        divBotoesGrupo.appendChild(btnExcluirTudo);
        if (permiteRenomear) {
            const btnRenomear = document.createElement('button');
            btnRenomear.innerText = '✏️';
            btnEditarnovoEstilo(btnRenomear);
            btnRenomear.title = 'Renomear divisão';
            btnRenomear.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                const grupoLimpo = nomeGrupo.replace('🔍 ', '');
                const novoNome = prompt('Novo nome para a divisão:', grupoLimpo);
                if (novoNome && novoNome.trim() !== '') {
                    const dict = isOculto ? obterOcultos() : obterNotas();
                    itens.forEach(({ url }) => {
                        if (dict[url]) dict[url].query = novoNome.trim().toLowerCase();
                    });
                    GM_setValue(isOculto ? CHAVE_OCULTOS : CHAVE_NOTAS, dict);
                    sincronizarBanco();
                    renderizarConteudoJanela();
                }
            };
            divBotoesGrupo.appendChild(btnRenomear);
        }
        summary.appendChild(spanNome);
        summary.appendChild(divBotoesGrupo);
        grupoDiv.appendChild(summary);
        const listaContainer = document.createElement('div');
        listaContainer.style.cssText = 'display: flex; flex-direction: column; gap: 6px; margin-top: 6px;';
        itens.forEach(({ url, item }) => renderizarCardItemGeral(url, item, urlAberta, listaContainer, isOculto, lista, opcoesCard));
        grupoDiv.appendChild(listaContainer);
        containerPai.appendChild(grupoDiv);
    }

    function btnEditarnovoEstilo(btn) {
        btn.style.cssText = 'background: #3a3b3c; color: #fff; border: none; padding: 2px 6px; border-radius: 3px; font-size: 9px; cursor: pointer;';
    }

    function renderizarCardItemGeral(url, item, urlAberta, container, isOculto = false, listaCard = null, opcoesCard = null) {
        const status = isOculto ? null : statusCasaDe(item);
        const lista = isOculto ? 'ocultos' : status;
        const ehGelado = status === 'gelada';
        const ehContato = status === 'contato';
        const filtroStatus = (opcoesCard && opcoesCard.filtroStatus) || 'todos';
        const estaAbertoAgora = urlAberta === url;
        const ehVendido = item.vendido === true || (item.historico && item.historico.some(h => String(h).includes('VENDIDO')));
        const tagCor = ehVendido ? '#e53935' : '#ff9800';
        const statusTag = item.indisponivel ? `<span style="background: ${tagCor}; color: #fff; font-size: 9px; padding: 1px 4px; border-radius: 3px; font-weight: bold; display: inline-block; margin-bottom: 2px;">${ehVendido ? '🛑 VENDIDO' : '🗑️ EXCLUÍDO'}</span>` : '';
        const abertoTag = estaAbertoAgora ? `<span style="background: #0084ff; color: #fff; font-size: 9px; padding: 1px 4px; border-radius: 3px; font-weight: bold; display: inline-block; margin-bottom: 2px; margin-right: 4px;">[ABERTO AGORA]</span>` : '';
        const desde = dataCurtaStatus(item.statusEm || (ehContato ? item.contatoEm : ehGelado ? item.geladoEm : null));
        const dias = diasSemResposta(item);
        const diasHtml = (['contato', 'gelada', 'vendidos', 'excluidos'].includes(filtroStatus) && dias !== null)
            ? `<span style="background: #3a3b3c; color: #e4e6eb; font-size: 9px; padding: 1px 4px; border-radius: 3px; font-weight: bold; display: inline-block; margin-bottom: 2px;">${dias === 0 ? 'hoje' : `há ${dias} dia${dias === 1 ? '' : 's'}`}</span>` : '';
        const tagStatusCasa = ehContato
            ? `<span style="background: #25D366; color: #052e16; font-size: 9px; padding: 1px 4px; border-radius: 3px; font-weight: bold; display: inline-block; margin-bottom: 2px;">💬 EM CONTATO${desde ? ' · desde ' + esc(desde) : ''}</span>`
            : ehGelado
                ? `<span style="background: #bae6fd; color: #075985; font-size: 9px; padding: 1px 4px; border-radius: 3px; font-weight: bold; display: inline-block; margin-bottom: 2px;">🧊 GELADA${desde ? ' · desde ' + esc(desde) : ''}${item.geladoMotivo ? ' · ' + esc(item.geladoMotivo) : ''}</span>`
                : '';
        let indicadorPreco = '<span style="color: #b0b3b8;" title="Preço manteve-se">⚪</span>';
        if (item.statusPreco === 'subiu') indicadorPreco = '<span style="color: #e53935; font-weight: bold;" title="Preço subiu">🔺</span>';
        else if (item.statusPreco === 'baixou') indicadorPreco = '<span style="color: #31a24c; font-weight: bold;" title="Preço baixou">▼</span>';
        let vendedorHtml = '';
        if (item.vendedor && item.vendedor.nome) {
            const fotoVendedor = item.vendedor.foto ? `<img src="${esc(item.vendedor.foto)}" style="width:16px;height:16px;border-radius:50%;object-fit:cover;">` : '👤';
            const perfilVendedor = item.vendedor.perfil ? `<a href="${esc(item.vendedor.perfil)}" target="_blank" rel="noopener" style="color: #b0b3b8; text-decoration: none;" title="Ver perfil do vendedor">${esc(item.vendedor.nome)}</a>` : `<span>${esc(item.vendedor.nome)}</span>`;
            vendedorHtml = `<div style="display: flex; align-items: center; gap: 4px; font-size: 10px; margin-top: 2px;">${fotoVendedor} ${perfilVendedor}</div>`;
        }
        let histHtml = '';
        if (item.historico && item.historico.length > 0) {
            histHtml = `
                <details style="margin-top: 4px; font-size: 10px; color: #b0b3b8;">
                    <summary style="cursor: pointer; color: #7c3aed; font-weight: bold;">📜 Histórico (${item.historico.length})</summary>
                    <div style="display: flex; flex-direction: column; gap: 2px; margin-top: 2px; padding-left: 4px; border-left: 2px solid #3e4042;">
                        ${item.historico.map(h => `<span>${esc(h)}</span>`).join('')}
                    </div>
                </details>`;
        }
        const localizacaoHtml = item.localizacao ? `<span style="color: #b0b3b8; font-size: 10px; display: block;">📍 ${esc(item.localizacao)}</span>` : '';
        const valorNotaTexto = isOculto ? (item.comentario || '') : obsDeItem(item);
        const chaveListaAtual = ((item.query || '').trim().toUpperCase()) || 'GERAL';
        const destinosMover = destinosListaAtuais.filter(n => n !== chaveListaAtual);
        const moverHtml = destinosMover.length ? `<select class="sel-mover-para" data-url="${esc(url)}" data-isoculto="${isOculto ? '1' : '0'}" title="Mover para outro grupo de modelo" style="width: 100%; background: #3a3b3c; border: 1px solid #3e4042; border-radius: 3px; color: #fff; font-size: 10px; padding: 2px; margin-top: 3px; box-sizing: border-box; cursor: pointer;">
                    <option value="">📂 Mover para...</option>
                    ${destinosMover.map(n => `<option value="${esc(n.toLowerCase())}">${esc(n)}</option>`).join('')}
                </select>` : '';
        // Fila de denúncia só no filtro Gelada: marcar manual, sem
        // denúncia automática; link do anúncio e da conversa (se houver).
        let denunciaHtml = '';
        if (filtroStatus === 'gelada' && ehGelado) {
            const conversa = linkConversaDe(item);
            denunciaHtml = `<div style="display: flex; flex-wrap: wrap; gap: 4px; align-items: center; margin-top: 3px;">
                ${item.denunciadoEm
                    ? `<span style="background: #7f1d1d; color: #fecaca; font-size: 9px; padding: 1px 4px; border-radius: 3px; font-weight: bold;">🚩 denunciado ${esc(dataCurtaStatus(item.denunciadoEm))}</span>`
                    : `<button class="btn-marcar-denunciado" data-url="${esc(url)}" title="Marcar como denunciado (a denúncia é feita por ti no Facebook)" style="background: #7f1d1d; color: #fff; border: none; padding: 3px 6px; border-radius: 4px; cursor: pointer; font-size: 10px; font-weight: bold;">🚩 marcar denunciado</button>`}
                <a href="${esc(url)}" target="_blank" rel="noopener" style="color: #7dd3fc; font-size: 10px; text-decoration: none;">🔗 abrir anúncio</a>
                ${conversa ? `<a href="${esc(conversa)}" target="_blank" rel="noopener" style="color: #25D366; font-size: 10px; text-decoration: none;">💬 conversa</a>` : ''}
            </div>`;
        }
        const btnContato = `<button class="btn-contato-item" data-url="${esc(url)}" title="Status em contato (esperando resposta)" style="background: #128C7E; color: #fff; border: none; padding: 4px 6px; border-radius: 4px; cursor: pointer; font-size: 11px;">💬</button>`;
        const btnGelar = `<button class="btn-gelar-item" data-url="${esc(url)}" title="Status gelada (não responde / denunciado)" style="background: #0369a1; color: #fff; border: none; padding: 4px 6px; border-radius: 4px; cursor: pointer; font-size: 11px;">🧊</button>`;
        const btnVoltar = `<button class="btn-voltar-interesse" data-url="${esc(url)}" title="Voltar pra Interesse (status livre)" style="background: #7c3aed; color: #fff; border: none; padding: 4px 6px; border-radius: 4px; cursor: pointer; font-size: 11px;">↩️</button>`;
        const btnOcultar = `<button class="btn-ocultar-item" data-url="${esc(url)}" title="Ocultar Anúncio" style="background: #ff9800; color: #fff; border: none; padding: 4px 6px; border-radius: 4px; cursor: pointer; font-size: 11px;">✕</button>`;
        const btnExcluir = `<button class="btn-excluir-permanente" data-url="${esc(url)}" data-isoculto="${isOculto ? '1' : '0'}" data-lista="${lista}" title="Excluir" style="background: #e53935; color: #fff; border: none; padding: 4px 6px; border-radius: 4px; cursor: pointer; font-size: 11px;">🗑️</button>`;
        let botoesAcao;
        if (isOculto) {
            botoesAcao = `
            <button class="btn-restaurar-item" data-url="${esc(url)}" title="Restaurar para Interesse" style="background: #7c3aed; color: #fff; border: none; padding: 4px 6px; border-radius: 4px; cursor: pointer; font-size: 11px;">↩️</button>
            ${btnContato}${btnGelar}${btnExcluir}`;
        } else if (ehContato) {
            botoesAcao = `${btnVoltar}${btnGelar}${btnOcultar}${btnExcluir}`;
        } else if (ehGelado) {
            botoesAcao = `${btnVoltar}${btnContato}${btnOcultar}${btnExcluir}`;
        } else {
            botoesAcao = `${btnContato}${btnGelar}${btnOcultar}${btnExcluir}`;
        }
        const checkboxHtml = (opcoesCard && opcoesCard.mostrarCheckbox)
            ? `<input type="checkbox" class="chk-lote-status" data-url="${esc(url)}" ${selecionadosLote.has(url) ? 'checked' : ''} title="Selecionar pra ação em lote" style="margin-top: 4px; cursor: pointer;">`
            : '';
        const div = document.createElement('div');
        div.className = 'fb-mp-card-lista';
        div.style.cssText = `display: flex; gap: 8px; padding: 6px; background: ${estaAbertoAgora ? '#182d4b' : '#242526'}; border-radius: 4px; border: 1px solid ${estaAbertoAgora ? '#0084ff' : (ehContato ? '#25D366' : (ehGelado ? '#7dd3fc' : (item.indisponivel ? tagCor : '#3e4042')))}; align-items: flex-start;`;
        div.innerHTML = `
            <div style="margin-top: 2px; flex-shrink: 0; display: flex; flex-direction: column; align-items: center;">${htmlImagem(url, item, 40)}${checkboxHtml}</div>
            <div style="flex-grow: 1; overflow: hidden;">
                <div>${abertoTag}${statusTag}${tagStatusCasa}${diasHtml}</div>
                <div style="display: flex; align-items: center; gap: 4px;">
                    <a href="${esc(url)}" target="_blank" rel="noopener" style="color: #a78bfa; text-decoration: none; font-weight: bold; font-size: 12px; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex-grow: 1;" title="${esc(item.titulo || 'Anúncio')}">${esc(item.titulo || 'Anúncio')}</a>
                    <button class="btn-editar-titulo-item" data-url="${esc(url)}" data-isoculto="${isOculto ? '1' : '0'}" data-lista="${lista}" style="background: none; border: none; cursor: pointer; font-size: 11px;" title="Editar Título">✏️</button>
                </div>
                <div style="display: flex; align-items: center; gap: 4px; margin-top: 2px;">
                    <span style="color: #31a24c; font-size: 11px; font-weight: bold;">${esc(formatarETratarPreco(item.preco))}</span>
                    ${indicadorPreco}
                </div>
                ${localizacaoHtml}
                ${vendedorHtml}
                <textarea class="edit-nota-item" data-url="${esc(url)}" data-isoculto="${isOculto ? '1' : '0'}" data-lista="${lista}" rows="${Math.min(8, Math.max(1, formatarObservacaoExibicao(valorNotaTexto).split('\n').length))}" placeholder="${isOculto ? 'Motivo...' : 'Anotação...'}" style="width: 100%; background: #1c1e21; border: 1px solid #3e4042; border-radius: 3px; color: #fff; font-size: 11px; line-height: 1.45; padding: 4px 6px; outline: none; box-sizing: border-box; margin-top: 2px; resize: vertical; overflow-y: auto; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;">${esc(formatarObservacaoExibicao(valorNotaTexto))}</textarea>
                ${moverHtml}
                ${denunciaHtml}
                ${histHtml}
            </div>
            <div style="display: flex; flex-direction: column; gap: 4px; flex-shrink: 0;">
                <button class="btn-atualizar-item-unico" data-url="${esc(url)}" data-isoculto="${isOculto ? '1' : '0'}" data-lista="${lista}" title="Atualizar" style="background: #7c3aed; color: #fff; border: none; padding: 4px 6px; border-radius: 4px; cursor: pointer; font-size: 11px;">🔄</button>
                ${botoesAcao}
            </div>
        `;
        container.appendChild(div);
    }

    function vincularEventosGeral(conteudo, isOculto = false) {
        conteudo.querySelectorAll('.btn-filtro-status').forEach(btn => {
            btn.onclick = () => {
                GM_setValue(CHAVE_FILTRO_STATUS_LISTA, btn.getAttribute('data-filtro-status'));
                selecionadosLote.clear();
                renderizarConteudoJanela();
            };
        });
        conteudo.querySelectorAll('.chk-lote-status').forEach(chk => {
            chk.onchange = () => {
                const url = chk.getAttribute('data-url');
                if (chk.checked) selecionadosLote.add(url);
                else selecionadosLote.delete(url);
                atualizarBarraLote(conteudo);
            };
        });
        conteudo.querySelectorAll('.btn-lote-destino').forEach(btn => {
            btn.onclick = () => {
                const destino = btn.getAttribute('data-destino');
                const aplicados = confirmarEAplicarLote([...selecionadosLote], destino);
                if (!aplicados) return;
                selecionadosLote.clear();
                notificar(`${aplicados} anúncio(s) movido(s) pra ${ROTULO_DESTINO_LOTE[destino] || destino}.`, 'sucesso');
                redesenharAposGelada();
                processarAnuncios();
            };
        });
        conteudo.querySelectorAll('.btn-marcar-denunciado').forEach(btn => {
            btn.onclick = (e) => {
                const url = e.currentTarget.getAttribute('data-url');
                const item = marcarDenunciado(url);
                notificar(`🚩 Marcado como denunciado: ${(item && item.titulo) || 'sem título'}`, 'sucesso');
                removerCardListaDoBotao(e.currentTarget);
                redesenharAposGelada();
            };
        });
        conteudo.querySelectorAll('.btn-atualizar-item-unico').forEach(btn => {
            btn.onclick = (e) => {
                const targetUrl = e.currentTarget.getAttribute('data-url');
                const targetIsOculto = e.currentTarget.getAttribute('data-lista') === 'ocultos';
                atualizarItemUnico(targetUrl, e.currentTarget, null, targetIsOculto);
            };
        });
        conteudo.querySelectorAll('.btn-editar-titulo-item').forEach(btn => {
            btn.onclick = (e) => {
                const url = e.currentTarget.getAttribute('data-url');
                const targetIsOculto = e.currentTarget.getAttribute('data-isoculto') === '1';
                const dict = targetIsOculto ? obterOcultos() : obterNotas();
                const item = dict[url];
                if (item) {
                    const novoTitulo = prompt('Editar título do anúncio:', item.titulo || '');
                    if (novoTitulo !== null) {
                        item.titulo = novoTitulo.trim() !== '' ? novoTitulo.trim() : 'Anúncio sem título';
                        item.modeloSalvo = '';
                        GM_setValue(targetIsOculto ? CHAVE_OCULTOS : CHAVE_NOTAS, dict);
                        sincronizarBanco();
                        renderizarConteudoJanela();
                    }
                }
            };
        });
        conteudo.querySelectorAll('.edit-nota-item').forEach(input => {
            ['keydown', 'keyup', 'keypress'].forEach(ev => input.addEventListener(ev, e => e.stopPropagation()));
            const url = input.getAttribute('data-url');
            const targetIsOculto = input.getAttribute('data-isoculto') === '1';
            input.addEventListener('input', () => {
                // Edição explícita no campo: grava direto preservando
                // status/grupo (limpar o campo é limpeza explícita).
                const dict = targetIsOculto ? obterOcultos() : obterNotas();
                if (!dict[url]) return;
                if (targetIsOculto) dict[url].comentario = input.value;
                else { dict[url].texto = input.value; dict[url].comentario = input.value; }
                dict[url].obsEm = new Date().toISOString();
                dict[url].observacaoApagadaEm = input.value.trim() ? null : new Date().toISOString();
                GM_setValue(targetIsOculto ? CHAVE_OCULTOS : CHAVE_NOTAS, dict);
                clearTimeout(timersNota[url]);
                timersNota[url] = setTimeout(() => { sincronizarBanco(); processarAnuncios(); }, 350);
            });
            input.addEventListener('change', () => {
                clearTimeout(timersNota[url]);
                sincronizarBanco();
                processarAnuncios();
            });
        });
        conteudo.querySelectorAll('.sel-mover-para').forEach(sel => {
            sel.onchange = () => {
                const destino = sel.value;
                if (!destino) return;
                const url = sel.getAttribute('data-url');
                const oculto = sel.getAttribute('data-isoculto') === '1';
                const dict = oculto ? obterOcultos() : obterNotas();
                if (dict[url]) {
                    dict[url].query = destino;
                    if (!dict[url].historico) dict[url].historico = [];
                    dict[url].historico.push(`[${dataFormatada()}] Movido para a lista ${destino.toUpperCase()}`);
                    GM_setValue(oculto ? CHAVE_OCULTOS : CHAVE_NOTAS, dict);
                    sincronizarBanco();
                }
                renderizarConteudoJanela();
            };
        });
        conteudo.querySelectorAll('.btn-ocultar-item').forEach(btn => {
            btn.onclick = (e) => {
                const url = e.currentTarget.getAttribute('data-url');
                const item = obterNotas()[url];
                if (item) salvarOculto(url, { ...item, comentario: obsDeItem(item) }, { descongelar: true });
                selecionadosLote.delete(url);
                notificar(`Anúncio ocultado: ${(item && item.titulo) || 'sem título'}`, 'sucesso');
                removerCardListaDoBotao(e.currentTarget);
                redesenharAposGelada();
                processarAnuncios();
            };
        });
        conteudo.querySelectorAll('.btn-restaurar-item').forEach(btn => {
            btn.onclick = (e) => {
                const urlRestaurar = e.currentTarget.getAttribute('data-url');
                const tituloRestaurar = (obterOcultos()[urlRestaurar] || {}).titulo;
                removerOculto(urlRestaurar);
                notificar(`Anúncio restaurado pra Interesse: ${tituloRestaurar || 'sem título'}`, 'sucesso');
                removerCardListaDoBotao(e.currentTarget);
                redesenharAposGelada();
                processarAnuncios();
            };
        });
        conteudo.querySelectorAll('.btn-gelar-item').forEach(btn => {
            btn.onclick = (e) => {
                const url = e.currentTarget.getAttribute('data-url');
                const item = obterNotas()[url] || obterOcultos()[url] || {};
                gelarAnuncio(url, item);
                selecionadosLote.delete(url);
                notificar(`🧊 Status gelada: ${item.titulo || 'sem título'}`, 'sucesso');
                removerCardListaDoBotao(e.currentTarget);
                redesenharAposGelada();
                processarAnuncios();
            };
        });
        conteudo.querySelectorAll('.btn-contato-item').forEach(btn => {
            btn.onclick = (e) => {
                const url = e.currentTarget.getAttribute('data-url');
                const item = obterNotas()[url] || obterOcultos()[url] || {};
                moverParaEmContato(url, item);
                selecionadosLote.delete(url);
                notificar(`💬 Em contato, esperando resposta: ${item.titulo || 'sem título'}`, 'sucesso');
                removerCardListaDoBotao(e.currentTarget);
                redesenharAposEmContato();
                processarAnuncios();
            };
        });
        conteudo.querySelectorAll('.btn-voltar-interesse').forEach(btn => {
            btn.onclick = (e) => {
                const url = e.currentTarget.getAttribute('data-url');
                const item = mudarStatusCasa(url, 'interesse', { ...(obterNotas()[url] || {}) });
                selecionadosLote.delete(url);
                notificar(`↩️ Voltou pra Interesse: ${(item && item.titulo) || 'sem título'}`, 'sucesso');
                removerCardListaDoBotao(e.currentTarget);
                redesenharAposGelada();
                processarAnuncios();
            };
        });
        conteudo.querySelectorAll('.btn-excluir-permanente').forEach(btn => {
            btn.onclick = (e) => {
                const url = e.currentTarget.getAttribute('data-url');
                const tituloExcluir = ((obterNotas()[url] || obterOcultos()[url]) || {}).titulo;
                excluirDeTodasListas(url);
                sincronizarBanco();
                selecionadosLote.delete(url);
                notificar(`Registro excluído: ${tituloExcluir || 'sem título'}`, 'info');
                removerCardListaDoBotao(e.currentTarget);
                redesenharAposGelada();
                processarAnuncios();
            };
        });
    }

    // =====================================================================
    // AVALIAÇÃO DE COMPRA (PAINEL 📊 COMPRA)
    // Base de revenda do modelo − defeitos marcados = teto de compra.
    // Bases/custos editados persistem por modelo; checkboxes por anúncio.
    // =====================================================================
    const CHAVE_AVALIACAO_CONFIG = 'fb_mp_avaliacao_compra_config_v1';
    const CHAVE_AVALIACAO_ITENS = 'fb_mp_avaliacao_compra_itens_v1';

    // Ordem de importância do Pedro (22/12/2026): tela, bateria, dock de
    // carga, botões, gaveta do chip, câmeras, tampa, carcaça e assim por
    // diante. "Vidro / tampa" funde o antigo "Vidro traseiro" com a tampa
    // (valores salvos de vidroTraseiro migram pra vidroTampa); Carcaça é
    // item próprio, depois da tampa. No fim dos defeitos vai o campo
    // livre nomeável; combustível/serviço e os DESCARTAR fecham a lista.
    // Serviço é só R$60 (a opção R$120 saiu em 22/12/2026; vereditos
    // antigos com R$120 continuam legíveis, histórico não é reescrito).
    const DEFEITOS_AVALIACAO = [
        { id: 'tela', rotulo: 'Tela' },
        { id: 'bateria', rotulo: 'Bateria' },
        { id: 'dock', rotulo: 'Dock de carga' },
        { id: 'botoes', rotulo: 'Botões' },
        { id: 'gavetaChip', rotulo: 'Gaveta do chip' },
        { id: 'cameraTraseira', rotulo: 'Câmera traseira' },
        { id: 'cameraFrontal', rotulo: 'Câmera frontal' },
        { id: 'vidroTampa', rotulo: 'Vidro / tampa' },
        { id: 'carcaca', rotulo: 'Carcaça' },
        { id: 'audio', rotulo: 'Alto-falante / microfone' },
        { id: 'livre', rotulo: 'Outro', livre: true },
        { id: 'combustivel', rotulo: 'Combustível', custoPadrao: 20, preSelecionado: true },
        { id: 'maoObra', rotulo: 'Serviço', custoPadrao: 60, preSelecionado: true },
        { id: 'faceId', rotulo: 'Face ID defeituoso', alerta: 'Face ID com problema: não pegar, nenhum modelo.' },
        { id: 'icloud', rotulo: 'iCloud bloqueado', alerta: 'iCloud bloqueado: descartar.' }
    ];

    // Migração de marcados salvos antes da v0.57.18: vidroTraseiro vira
    // vidroTampa; a antiga opção Serviço R$120 (maoObraServico) vira o
    // Serviço único. Ids desconhecidos são descartados.
    function migrarMarcadosAvaliacao(marcados) {
        const validos = new Set(DEFEITOS_AVALIACAO.map(d => d.id));
        const resultado = new Set();
        (marcados || []).forEach(id => {
            const novo = id === 'vidroTraseiro' ? 'vidroTampa'
                : id === 'maoObraServico' ? 'maoObra' : id;
            if (validos.has(novo)) resultado.add(novo);
        });
        return resultado;
    }

    // Padrões que o Pedro já deu (25/12/2026, Calculadora de Compra):
    // tela é a PRIMEIRA LINHA dele, nunca a mais barata da CS CELL.
    // iPhone 11 base R$700 tela R$80 (não R$50/55); XR base R$500,
    // tela R$90, bateria R$70, vidro/tampa R$20.
    const PADRAO_AVALIACAO = {
        'iPhone XR': { base: 500, custos: { tela: 90, bateria: 70, vidroTampa: 20 } },
        'iPhone 11': { base: 700, custos: { tela: 80, bateria: 70 } }
    };

    function detectarModeloAvaliacao(titulo) {
        const t = ' ' + String(titulo || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' ';
        const modelos = [
            [/ iphone (1[1-9]) pro max /, m => `iPhone ${m[1]} Pro Max`],
            [/ iphone (1[1-9]) pro /, m => `iPhone ${m[1]} Pro`],
            [/ iphone (1[1-9]) plus /, m => `iPhone ${m[1]} Plus`],
            [/ iphone (1[1-9]) mini /, m => `iPhone ${m[1]} mini`],
            [/ iphone (1[1-9]) /, m => `iPhone ${m[1]}`],
            [/ iphone xr /, () => 'iPhone XR'],
            [/ iphone xs max /, () => 'iPhone XS Max'],
            [/ iphone xs /, () => 'iPhone XS'],
            [/ iphone x /, () => 'iPhone X'],
            [/ iphone se( 20\d\d| [123](a|ª)? geracao)? /, () => 'iPhone SE'],
            [/ iphone ([5-9]) plus /, m => `iPhone ${m[1]} Plus`],
            [/ iphone ([5-9]) /, m => `iPhone ${m[1]}`]
        ];
        for (const [regex, montar] of modelos) {
            const m = t.match(regex);
            if (m) return montar(m);
        }
        return '';
    }

    function obterConfigAvaliacao() {
        const cfg = GM_getValue(CHAVE_AVALIACAO_CONFIG, {});
        return (cfg && typeof cfg === 'object') ? cfg : {};
    }

    function configModeloAvaliacao(modelo) {
        const cfg = obterConfigAvaliacao();
        const salvo = cfg[modelo] || {};
        const padrao = PADRAO_AVALIACAO[modelo] || {};
        const custos = Object.assign({}, padrao.custos || {}, salvo.custos || {});
        // Migração v0.57.18: custo salvo do antigo "Vidro traseiro"
        // vale pro "Vidro / tampa" quando este ainda não tem valor.
        if ((custos.vidroTampa === undefined || custos.vidroTampa === null) &&
            custos.vidroTraseiro !== undefined && custos.vidroTraseiro !== null) {
            custos.vidroTampa = custos.vidroTraseiro;
        }
        return {
            base: (salvo.base !== undefined && salvo.base !== null && salvo.base !== '') ? salvo.base : (padrao.base !== undefined ? padrao.base : ''),
            baseAtualizadoEm: salvo.baseAtualizadoEm || '',
            atualizadoEm: salvo.atualizadoEm || salvo.baseAtualizadoEm || '',
            custos,
            nomes: Object.assign({}, salvo.nomes || {})
        };
    }

    function salvarConfigModeloAvaliacao(modelo, config) {
        if (!modelo) return;
        const cfg = obterConfigAvaliacao();
        cfg[modelo] = config;
        GM_setValue(CHAVE_AVALIACAO_CONFIG, cfg);
    }

    function obterEstadoAvaliacaoItem(url) {
        const itens = GM_getValue(CHAVE_AVALIACAO_ITENS, {});
        return (itens && itens[url]) ? itens[url] : null;
    }

    function salvarEstadoAvaliacaoItem(url, estado) {
        const itens = GM_getValue(CHAVE_AVALIACAO_ITENS, {}) || {};
        itens[url] = estado;
        GM_setValue(CHAVE_AVALIACAO_ITENS, itens);
    }

    function numeroAvaliacao(valor) {
        if (valor === null || valor === undefined || valor === '') return null;
        const n = parseFloat(String(valor).replace(',', '.'));
        return isNaN(n) ? null : n;
    }

    function reaisAvaliacao(n) {
        return 'R$' + formatarNumeroBR(n);
    }

    // =====================================================================
    // NÚCLEO COMPARTILHADO DA AVALIAÇÃO (v0.57.15)
    // A conta e o texto do veredito moram aqui, puros (sem DOM), e são
    // usados pelo painel 📊 Compra, único lugar da calculadora desde a
    // v0.57.19 (a cópia da aba Item Aberto foi removida a pedido do Pedro).
    // marcados: Set de ids de DEFEITOS_AVALIACAO; custos: mapa id -> valor
    // (número ou string de input); base: número ou null.
    // =====================================================================
    function calcularAvaliacaoCompra(base, marcados, custos, nomes) {
        const marcadosSet = marcados instanceof Set ? marcados : new Set(marcados || []);
        const custosMapa = custos || {};
        const alertas = DEFEITOS_AVALIACAO.filter(d => d.alerta && marcadosSet.has(d.id));
        const descontos = DEFEITOS_AVALIACAO
            .filter(d => !d.alerta && marcadosSet.has(d.id))
            .map(d => ({ id: d.id, rotulo: (nomes && String(nomes[d.id] || '').trim()) || d.rotulo, custo: numeroAvaliacao(
                (custosMapa[d.id] !== undefined && custosMapa[d.id] !== null && custosMapa[d.id] !== '')
                    ? custosMapa[d.id] : d.custoPadrao) || 0 }));
        const totalDesconto = descontos.reduce((soma, d) => soma + d.custo, 0);
        const baseNum = numeroAvaliacao(base);
        return { base: baseNum, alertas, descontos, totalDesconto, teto: baseNum === null ? null : baseNum - totalDesconto };
    }

    // Formato do painel 📊 Compra (v0.57.45; ordem v0.57.48,
    // exemplo exato do Pedro): Vale até abre a anotação, depois
    // Base de revenda, um desconto por linha com ✕ e −R$ e Total
    // de descontos por último. DESCARTAR abre em destaque, sem conta.
    //   Vale até R$320
    //   Base de revenda R$500
    //   ✕ Bateria −R$80
    //   ✕ Vidro / tampa −R$20
    //   ✕ Combustível −R$20
    //   ✕ Serviço −R$60
    //   Total de descontos −R$180
    function textoVereditoAvaliacao(modelo, c, observacao) {
        const obs = String(observacao || '').trim();
        if (c.alertas.length > 0) {
            return `⛔ DESCARTAR — ${c.alertas.map(d => d.rotulo).join(' + ')}` +
                (obs ? `\n${obs}` : '');
        }
        if (c.teto === null) return 'Sem base de revenda definida' + (obs ? `\n${obs}` : '');
        const linhas = [`Vale até ${reaisAvaliacao(Math.max(c.teto, 0))}`,
                        `Base de revenda ${reaisAvaliacao(c.base)}`]
            .concat(c.descontos.map(d => `✕ ${d.rotulo} −${reaisAvaliacao(d.custo)}`))
            .concat([`Total de descontos −${reaisAvaliacao(c.totalDesconto)}`]);
        if (obs) linhas.push(obs);
        return linhas.join('\n');
    }

    // Exibição de observação ANTIGA da calculadora (formato até a
    // v0.57.44) no formato novo, SEM reescrever o dado gravado: só
    // converte quando o texto inteiro casa com o veredito antigo
    // (cabeça "base R$X vale R$Y se resto ok" + linhas "rótulo R$Z",
    // com observação livre opcional no fim). Texto escrito à mão
    // pelo Pedro não casa e volta intacto.
    function formatarObservacaoExibicao(texto) {
        const bruto = String(texto || '');
        const t = bruto.trim();
        if (!t) return bruto;
        const cap = r => r.charAt(0).toUpperCase() + r.slice(1);
        const mDesc = t.match(/^[^:\n]+: DESCARTAR — ([^\n]+)(?:\n([\s\S]*))?$/);
        if (mDesc) {
            const motivo = cap(mDesc[1].trim())
                .replace(/^Face id\b/, 'Face ID').replace(/^Icloud\b/, 'iCloud');
            return `⛔ DESCARTAR — ${motivo}` + (mDesc[2] ? `\n${mDesc[2].trim()}` : '');
        }
        const linhas = t.split('\n');
        // Formato v0.57.45–47 (Base primeiro, Vale até por último):
        // converte a exibição pra Vale até primeiro, só em match
        // inteiro do formato gerado (+ observação livre opcional).
        const mBase = linhas[0].match(/^Base de revenda (R\$[\d.,]+)$/);
        if (mBase) {
            let j = 1;
            const desc = [];
            for (; j < linhas.length; j++) {
                if (!/^✕ .+ −R\$[\d.,]+$/.test(linhas[j])) break;
                desc.push(linhas[j]);
            }
            const mTot = (linhas[j] || '').match(/^Total de descontos −(R\$[\d.,]+)$/);
            const mVale = (linhas[j + 1] || '').match(/^Vale até (R\$[\d.,]+)$/);
            if (!mTot || !mVale) return bruto;
            const resto45 = linhas.slice(j + 2).join('\n').trim();
            const novas45 = [`Vale até ${mVale[1]}`, `Base de revenda ${mBase[1]}`]
                .concat(desc)
                .concat([`Total de descontos −${mTot[1]}`]);
            if (resto45) novas45.push(resto45);
            return novas45.join('\n');
        }
        const mCab = linhas[0].match(/^(?:.*❌ )?base (R\$[\d.,]+) vale (R\$[\d.,]+) se resto ok$/);
        if (!mCab) return bruto;
        const descontos = [];
        let total = 0;
        let i = 1;
        for (; i < linhas.length; i++) {
            const m = linhas[i].match(/^(.+?) (R\$[\d.,]+)$/);
            if (!m) break;
            descontos.push(`✕ ${cap(m[1].trim())} −${m[2]}`);
            total += parseFloat(m[2].replace('R$', '').replace(/\./g, '').replace(',', '.')) || 0;
        }
        const resto = linhas.slice(i).join('\n').trim();
        const novas = [`Vale até ${mCab[2]}`, `Base de revenda ${mCab[1]}`]
            .concat(descontos)
            .concat([`Total de descontos −${reaisAvaliacao(total)}`]);
        if (resto) novas.push(resto);
        return novas.join('\n');
    }

    // ---- Busca de aparelho na base do Radar (puro, testável) ----
    function normalizarBuscaCompra(txt) {
        return String(txt || '').toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9+]+/g, ' ').replace(/\s+/g, ' ').trim();
    }

    // Nome de exibição: "Apple"+"iPhone 11" -> "iPhone 11";
    // "Motorola"+"Moto Edge 20" -> "Moto Edge 20"; marca fora do modelo
    // (ex.: "Realme"+"C55") -> "Realme C55".
    function nomeAparelhoCompra(ap) {
        if (!ap) return '';
        const marca = String(ap.marca || '').trim();
        const modelo = String(ap.modelo || '').trim();
        if (!modelo) return marca;
        if (!marca) return modelo;
        const marcaNorm = normalizarBuscaCompra(marca);
        const modeloNorm = normalizarBuscaCompra(modelo);
        if (modeloNorm === marcaNorm || modeloNorm.startsWith(marcaNorm + ' ')) return modelo;
        const aliases = {
            apple: ['iphone', 'ipad'], samsung: ['galaxy'],
            xiaomi: ['redmi', 'poco', 'mi'], motorola: ['moto', 'edge', 'razr'],
            google: ['pixel'], asus: ['zenfone', 'rog']
        };
        const lista = aliases[marcaNorm] || [];
        if (lista.some(a => modeloNorm === a || modeloNorm.startsWith(a + ' '))) return modelo;
        return marca + ' ' + modelo;
    }

    function buscarAparelhosCompra(aparelhos, consulta, limite) {
        const lista = (Array.isArray(aparelhos) ? aparelhos : [])
            .filter(ap => ap && String(ap.modelo || '').trim());
        const max = limite || 12;
        const q = normalizarBuscaCompra(consulta);
        if (!q) {
            // Busca vazia: os mais vendidos primeiro (atalho de navegação).
            return lista.slice()
                .sort((a, b) => (numeroAvaliacao(b.vendidos30d) || 0) - (numeroAvaliacao(a.vendidos30d) || 0))
                .slice(0, Math.min(max, 8));
        }
        const qCompacto = q.replace(/ /g, '');
        const tokens = q.split(' ');
        const pontuados = [];
        for (const ap of lista) {
            const nome = nomeAparelhoCompra(ap);
            const nomeNorm = normalizarBuscaCompra(nome);
            const modeloNorm = normalizarBuscaCompra(ap.modelo);
            const completo = normalizarBuscaCompra(String(ap.marca || '') + ' ' + String(ap.modelo || ''));
            const compacto = completo.replace(/ /g, '');
            const nomeCompacto = nomeNorm.replace(/ /g, '');
            const bate = tokens.every(t => completo.includes(t)) || compacto.includes(qCompacto) || nomeCompacto.includes(qCompacto);
            if (!bate) continue;
            let pontos = 0;
            if (nomeNorm === q || modeloNorm === q || completo === q) pontos += 100;
            if (nomeNorm.startsWith(q) || modeloNorm.startsWith(q)) pontos += 60;
            if (completo.startsWith(q)) pontos += 50;
            if (nomeCompacto.startsWith(qCompacto) || compacto.startsWith(qCompacto)) pontos += 40;
            const palavras = completo.split(' ');
            tokens.forEach(t => {
                if (palavras.some(p => p.startsWith(t))) pontos += 10;
                else if (completo.includes(t)) pontos += 3;
            });
            pontuados.push({ ap, pontos, nome });
        }
        pontuados.sort((a, b) => b.pontos - a.pontos ||
            (numeroAvaliacao(b.ap.vendidos30d) || 0) - (numeroAvaliacao(a.ap.vendidos30d) || 0) ||
            a.nome.localeCompare(b.nome));
        return pontuados.slice(0, max).map(p => p.ap);
    }

    // Casa o modelo detectado no anúncio (classificador) com um aparelho
    // da base: exato, compacto ("iphone11"), prefixo com fronteira de
    // palavra ("Redmi Note 11" x "Redmi Note 11 4G") ou modelo no fim do
    // nome detectado ("Galaxy A12" x modelo "A12"). Sem casamento: null.
    function encontrarAparelhoCompra(aparelhos, modeloDetectado) {
        const q = normalizarBuscaCompra(modeloDetectado);
        if (!q || !Array.isArray(aparelhos)) return null;
        const qCompacto = q.replace(/ /g, '');
        let melhor = null, melhorPontos = -1;
        for (const ap of aparelhos) {
            if (!ap || !String(ap.modelo || '').trim()) continue;
            const nomeNorm = normalizarBuscaCompra(nomeAparelhoCompra(ap));
            const modeloNorm = normalizarBuscaCompra(ap.modelo);
            const completo = normalizarBuscaCompra(String(ap.marca || '') + ' ' + String(ap.modelo || ''));
            let pontos = -1;
            if (nomeNorm === q || modeloNorm === q || completo === q) pontos = 100;
            else if (nomeNorm.replace(/ /g, '') === qCompacto || modeloNorm.replace(/ /g, '') === qCompacto) pontos = 95;
            else if (nomeNorm.startsWith(q + ' ') || modeloNorm.startsWith(q + ' ')) pontos = 80 - Math.min(20, nomeNorm.length - q.length);
            else if (q.startsWith(nomeNorm + ' ') || q.startsWith(modeloNorm + ' ')) pontos = 75 - Math.min(20, q.length - modeloNorm.length);
            else if (modeloNorm && q.endsWith(' ' + modeloNorm)) pontos = 70;
            if (pontos > melhorPontos) { melhorPontos = pontos; melhor = ap; }
        }
        return melhorPontos >= 0 ? melhor : null;
    }

    // Faixas AnTuTu v10 (consolidação das referências de fim de 2026, que são
    // V11, aplicadas à base V10 — leitura conservadora pro mercado de usados):
    // básico até 550 mil; intermediário 550-900 mil; intermediário premium
    // 900 mil-1,4 milhão; flagship de entrada 1,4-2,2 milhões; flagship atual
    // acima de 2,2 milhões. Cor + nome em texto (não só cor).
    function faixaAntutuCompra(antutu) {
        const a = numeroAvaliacao(antutu);
        if (a === null) return null;
        if (a <= 550000) return { nome: 'básico', cor: '#9ca3af' };
        if (a <= 900000) return { nome: 'intermediário', cor: '#4ade80' };
        if (a <= 1400000) return { nome: 'intermediário premium', cor: '#60a5fa' };
        if (a <= 2200000) return { nome: 'flagship de entrada', cor: '#c084fc' };
        return { nome: 'flagship atual', cor: '#fbbf24' };
    }

    function formatarDataDadosCompra(geradoEm) {
        const s = String(geradoEm || '').trim();
        const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
        return m ? `${m[3]}/${m[2]}/${m[1]}` : s;
    }

    // =====================================================================
    // PAINEL DE COMPRA 📊 (v0.57.15)
    // Painel irmão do Helper, colado à direita com gap de 8px e mesma
    // altura (sem espaço à direita, encosta à esquerda; em tela estreita
    // sobrepõe sem empurrar o Helper). Busca de aparelho na base do Radar
    // (GET /api/radar-dados com o token do sync, cache local de 24h),
    // card com uma informação rotulada por linha (AnTuTu/Tela/Vendidos,
    // igual ao Radar) e calculadora ligada à avaliação existente: mesmo
    // núcleo de conta/texto (calcularAvaliacaoCompra/textoVereditoAvaliacao),
    // mesmos marcados por anúncio e mesma config de custos por modelo.
    // Base sugerida = mediana de vendidos; tela pré-preenchida com o
    // custo CS. Pré-preenchimento NÃO sobrescreve a config salva do
    // modelo: só grava quando o Pedro edita o campo ou salva na
    // observação. Campo null na base = "sem dado", nunca inventado.
    // Tudo isolado via executarModulo/try-catch: erro aqui nunca derruba
    // filtros, listas, item aberto, sync ou coleta.
    // =====================================================================
    const RADAR_ENDPOINT = 'https://boardview-pj-mobile.vercel.app/api/radar-dados';
    const RADAR_CACHE_VALIDADE_MS = 24 * 60 * 60 * 1000;
    const PAINEL_COMPRA_LARGURA = 300;
    const COMPRA = {
        aberto: false,
        dados: null,            // { geradoEm, referencia, aparelhos }
        buscadoEm: 0,           // quando o cache foi buscado (ms)
        carregando: false,
        erroDados: '',
        selecionado: null,      // aparelho da base ou null (manual)
        buscaTexto: '',
        modeloDetectado: '',    // modelo do anúncio aberto (classificador)
        ultimaUrlAuto: undefined, // última URL que disparou o pré-preenchimento
        urlItem: '',
        base: '',
        custos: {},
        nomes: {},              // nomes do campo livre por id (config do modelo)
        marcados: new Set(DEFEITOS_AVALIACAO.filter(d => d.preSelecionado).map(d => d.id)),
        calculoAtual: null,
        resultados: [],
        indiceAtivo: -1,
        observacao: '',           // observação da avaliação (v0.57.44)
        editandoVereditoId: '',   // id em edição no histórico (v0.57.44)
        anuncioUrlEditando: '',   // link do anúncio em edição
        telaSugeridaCS: null,     // sugestão CS rotulada, nunca padrão
        dropdownAberto: '',       // peça com dropdown de opções aberto (v0.57.47)
        baseSugerida: false,      // base veio da mediana (sugestão)
        camposEditados: new Set(), // base/custos/nomes editados por ele
        historicoAberto: false,   // histórico de vereditos do modelo (v0.57.16)
        historicoModelo: '',      // modelo a que o estado acima se refere
        buscaManual: false,       // ele digitou/selecionou: detecção não sobrescreve
        listenersLigados: false
    };

    function modeloConfigCompra() {
        if (COMPRA.selecionado) return nomeAparelhoCompra(COMPRA.selecionado);
        return (COMPRA.buscaTexto || '').trim() || COMPRA.modeloDetectado || '';
    }

    // O veredito do painel só alimenta o preenchimento automático da
    // observação vazia (AVALIACAO_ATUAL) quando o aparelho em tela é o
    // do anúncio aberto — explorar outro modelo não contamina o item.
    function compraCorrespondeAoItem() {
        if (!COMPRA.urlItem) return false;
        if (!COMPRA.modeloDetectado) return true;
        if (COMPRA.selecionado) {
            const achado = encontrarAparelhoCompra([COMPRA.selecionado], COMPRA.modeloDetectado);
            return !!achado;
        }
        return normalizarBuscaCompra(COMPRA.buscaTexto) === normalizarBuscaCompra(COMPRA.modeloDetectado);
    }

    function custosIniciaisCompra(modelo) {
        const config = modelo ? configModeloAvaliacao(modelo) : { custos: {} };
        const custos = Object.assign({}, config.custos || {});
        DEFEITOS_AVALIACAO.forEach(d => {
            if ((custos[d.id] === undefined || custos[d.id] === null) && d.custoPadrao !== undefined) {
                custos[d.id] = d.custoPadrao;
            }
        });
        return custos;
    }

    function nomesIniciaisCompra(modelo) {
        const config = modelo ? configModeloAvaliacao(modelo) : { nomes: {} };
        return Object.assign({}, config.nomes || {});
    }

    function aplicarSelecaoCompra(ap) {
        if (!ap) return;
        COMPRA.selecionado = ap;
        COMPRA.buscaTexto = nomeAparelhoCompra(ap);
        // Base: a que o Pedro já definiu pra esse modelo manda; sem ela,
        // a sugerida é a mediana; sem mediana, campo vazio pra digitar.
        const cfgModelo = configModeloAvaliacao(nomeAparelhoCompra(ap));
        const temBaseDele = cfgModelo.base !== '' && cfgModelo.base !== null && cfgModelo.base !== undefined;
        COMPRA.base = temBaseDele ? cfgModelo.base
            : ((ap.mediana === null || ap.mediana === undefined) ? '' : ap.mediana);
        COMPRA.baseSugerida = !temBaseDele && COMPRA.base !== '';
        COMPRA.custos = custosIniciaisCompra(nomeAparelhoCompra(ap));
        COMPRA.nomes = nomesIniciaisCompra(nomeAparelhoCompra(ap));
        COMPRA.observacao = '';
        COMPRA.editandoVereditoId = '';
        COMPRA.anuncioUrlEditando = '';
        COMPRA.camposEditados = new Set();
        // Tela: o valor DELE (salvo/padrão primeira linha) manda. A mais
        // barata da CS CELL só entra como sugestão rotulada quando o
        // modelo ainda não tem valor dele — e sugestão não editada
        // nunca é gravada como padrão (v0.57.44).
        COMPRA.telaSugeridaCS = null;
        const temTelaDele = cfgModelo.custos && cfgModelo.custos.tela !== undefined &&
            cfgModelo.custos.tela !== null && cfgModelo.custos.tela !== '';
        if (!temTelaDele && ap.tela && ap.tela.preco !== null && ap.tela.preco !== undefined) {
            COMPRA.custos.tela = ap.tela.preco;
            COMPRA.telaSugeridaCS = ap.tela.preco;
        }
        const inputBusca = document.getElementById('compra-busca');
        if (inputBusca && inputBusca.value !== COMPRA.buscaTexto) inputBusca.value = COMPRA.buscaTexto;
        esconderResultadosCompra();
        renderizarPainelCompra();
        try { sincronizarMotor('modelo'); } catch (e) { /* acessório */ }
    }

    function resetarCalculadoraCompra() {
        COMPRA.selecionado = null;
        COMPRA.base = '';
        COMPRA.custos = custosIniciaisCompra('');
        COMPRA.nomes = {};
        COMPRA.observacao = '';
        COMPRA.editandoVereditoId = '';
        COMPRA.anuncioUrlEditando = '';
        COMPRA.telaSugeridaCS = null;
        COMPRA.baseSugerida = false;
        COMPRA.camposEditados = new Set();
    }

    // Dois nomes de modelo correspondem? (igual normalizado, ou um é
    // prefixo do outro: "Redmi Note 12" ~ "Redmi Note 12 4G").
    function modelosCorrespondemCompra(a, b) {
        const na = normalizarBuscaCompra(a);
        const nb = normalizarBuscaCompra(b);
        if (!na || !nb) return false;
        return na === nb || na.startsWith(nb + ' ') || nb.startsWith(na + ' ') ||
            na.replace(/ /g, '') === nb.replace(/ /g, '');
    }

    // Modelo do anúncio aberto, SÓ de fontes confiáveis (v0.57.22):
    // modelo salvo daquele anúncio, título salvo, H1 e descrição do
    // DIÁLOGO do anúncio. Nunca da grade atrás (role=main) nem do
    // texto inteiro da página: ao recarregar, o diálogo ainda não
    // renderizou e a grade tem outros aparelhos (era daí que vinha o
    // "iPhone 12 Pro por padrão" com o anúncio sendo um Redmi).
    // Não reconhecido = '' (busca vazia pra escolha manual).
    function detectarModeloAnuncioAbertoCompra(url) {
        try {
            const notas = obterNotas();
            const ocultos = obterOcultos();
            const salvo = notas[url] || ocultos[url] || null;
            if (salvo && salvo.modeloSalvo) return salvo.modeloSalvo;
            const valido = (modelo) => modelo && !/não identificado|não-celular/i.test(modelo) ? modelo : '';
            const doTitulo = (titulo) => valido(classificarMarcaModelo(titulo || '', '').modelo) ||
                detectarModeloAvaliacao(titulo || '') || '';
            let modelo = doTitulo(salvo && salvo.titulo);
            if (modelo) return modelo;
            let raiz = null;
            try { raiz = selecionarRaizAnuncio(document); } catch (e) { raiz = null; }
            const ehDialogo = !!(raiz && raiz.matches &&
                raiz.matches('div[role="dialog"], [aria-modal="true"]'));
            if (!ehDialogo) return '';
            let tituloDialogo = '';
            try {
                const dadosH1 = extrairDadosPorH1(raiz);
                if (dadosH1 && dadosH1.titulo) tituloDialogo = dadosH1.titulo;
            } catch (e) { /* sem H1 confiável */ }
            modelo = doTitulo(tituloDialogo);
            if (modelo) return modelo;
            // Descrição do diálogo, cortada antes das seções de
            // relacionados (que citam outros aparelhos).
            const textoDialogo = String(raiz.innerText || raiz.textContent || '')
                .split(/pesquisas relacionadas|related searches|anúncios relacionados|similar listings|você também pode gostar|mais anúncios/i)[0]
                .slice(0, 1500);
            return valido(classificarMarcaModelo(tituloDialogo, textoDialogo).modelo) || '';
        } catch (e) {
            return '';
        }
    }

    // Pré-preenche com o anúncio aberto quando ele troca (ou na primeira
    // abertura). Reabrir no mesmo anúncio mantém a escolha manual.
    // Modelo persistido de sessão anterior só é restaurado se
    // corresponder ao anúncio atual (detecção confiável); sem
    // correspondência, descarta e abre vazio. Se nada foi detectado
    // ainda (diálogo renderizando), tenta de novo nos próximos ciclos
    // até detectar ou ele escolher manualmente.
    function sincronizarCompraComItemAberto() {
        const url = extrairUrlAberto() || '';
        if (url === COMPRA.ultimaUrlAuto) {
            COMPRA.urlItem = url;
            if (url && !COMPRA.modeloDetectado && !COMPRA.buscaManual &&
                !COMPRA.selecionado && !(COMPRA.buscaTexto || '').trim()) {
                if (detectarModeloAnuncioAbertoCompra(url)) {
                    COMPRA.ultimaUrlAuto = undefined; // refaz o pré-preenchimento
                    sincronizarCompraComItemAberto();
                }
            }
            return;
        }
        COMPRA.ultimaUrlAuto = url;
        COMPRA.urlItem = url;
        COMPRA.buscaManual = false;
        const estado = url ? obterEstadoAvaliacaoItem(url) : null;
        COMPRA.marcados = estado
            ? migrarMarcadosAvaliacao(estado.marcados || [])
            : new Set(DEFEITOS_AVALIACAO.filter(d => d.preSelecionado).map(d => d.id));
        const detectado = url ? detectarModeloAnuncioAbertoCompra(url) : '';
        COMPRA.modeloDetectado = (detectado && estado && estado.modelo &&
            modelosCorrespondemCompra(estado.modelo, detectado) &&
            String(estado.modelo).length > String(detectado).length)
            ? estado.modelo
            : detectado;
        resetarCalculadoraCompra();
        if (COMPRA.modeloDetectado) {
            const ap = COMPRA.dados ? encontrarAparelhoCompra(COMPRA.dados.aparelhos, COMPRA.modeloDetectado) : null;
            if (ap) { aplicarSelecaoCompra(ap); return; }
            COMPRA.buscaTexto = COMPRA.modeloDetectado;
            // Sem aparelho casado na base (ou painel nunca aberto): a
            // calculadora parte da config salva do modelo, pra o
            // veredito do Salvar Interesse sair da conta dele.
            const cfgManual = configModeloAvaliacao(COMPRA.modeloDetectado);
            COMPRA.base = cfgManual.base;
            COMPRA.custos = custosIniciaisCompra(COMPRA.modeloDetectado);
            COMPRA.nomes = nomesIniciaisCompra(COMPRA.modeloDetectado);
        } else {
            COMPRA.buscaTexto = '';
        }
        const inputBusca = document.getElementById('compra-busca');
        if (inputBusca) inputBusca.value = COMPRA.buscaTexto;
        renderizarPainelCompra();
    }

    // ---- Dados do Radar: cache 24h + token do sync ----
    function carregarDadosCompra(forcar) {
        try {
            if (!COMPRA.dados) {
                const cache = GM_getValue(CHAVE_RADAR_CACHE, null);
                if (cache && cache.dados && Array.isArray(cache.dados.aparelhos)) {
                    COMPRA.dados = cache.dados;
                    COMPRA.buscadoEm = cache.buscadoEm || 0;
                    aoReceberDadosCompra();
                }
            }
            const cacheFresco = COMPRA.dados && COMPRA.buscadoEm &&
                (Date.now() - COMPRA.buscadoEm) < RADAR_CACHE_VALIDADE_MS;
            if (cacheFresco && !forcar) { COMPRA.erroDados = ''; renderizarStatusCompra(); return; }
            if (COMPRA.carregando) return;
            const token = (obterConfigSync() && obterConfigSync().token) || '';
            if (!token) {
                COMPRA.erroDados = COMPRA.dados
                    ? 'Sem token de sync configurado — usando os dados em cache. Configure pelo botão ☁️ pra atualizar.'
                    : 'Sem token de sync configurado — configure pelo botão ☁️ pra carregar os dados do Radar. A calculadora manual continua funcionando.';
                renderizarStatusCompra();
                return;
            }
            COMPRA.carregando = true;
            renderizarStatusCompra();
            const falhar = (mensagem) => {
                COMPRA.carregando = false;
                COMPRA.erroDados = mensagem + (COMPRA.dados ? ' Usando os dados em cache.' : ' A calculadora manual continua funcionando.');
                renderizarStatusCompra();
            };
            GM_xmlhttpRequest({
                method: 'GET',
                url: RADAR_ENDPOINT + '?token=' + encodeURIComponent(token),
                timeout: 20000,
                onload: (resp) => {
                    try {
                        if (resp.status >= 200 && resp.status < 300) {
                            let dados = null;
                            try { dados = JSON.parse(resp.responseText); } catch (e) { dados = null; }
                            if (!dados || !Array.isArray(dados.aparelhos)) {
                                falhar('Resposta inesperada do Radar (sem lista de aparelhos).');
                                return;
                            }
                            COMPRA.dados = dados;
                            COMPRA.buscadoEm = Date.now();
                            COMPRA.carregando = false;
                            COMPRA.erroDados = '';
                            try { GM_setValue(CHAVE_RADAR_CACHE, { buscadoEm: COMPRA.buscadoEm, dados }); } catch (e) { /* cache é acessório */ }
                            aoReceberDadosCompra();
                            renderizarStatusCompra();
                        } else if (resp.status === 401 || resp.status === 403) {
                            falhar(`Token de sincronização recusado pelo Radar (HTTP ${resp.status}) — confira o token na configuração ☁️.`);
                        } else {
                            falhar(`Falha ao buscar dados do Radar: HTTP ${resp.status}.`);
                        }
                    } catch (e) {
                        falhar('Erro ao ler os dados do Radar.');
                    }
                },
                onerror: () => falhar('Falha de rede ao buscar dados do Radar.'),
                ontimeout: () => falhar('Radar sem resposta em 20s (timeout).')
            });
        } catch (e) {
            COMPRA.carregando = false;
            COMPRA.erroDados = 'Erro ao buscar dados do Radar.' + (COMPRA.dados ? ' Usando os dados em cache.' : '');
            renderizarStatusCompra();
        }
    }

    // Dados novos (cache ou rede): casa o modelo detectado que estava
    // esperando a base, ou atualiza o card do selecionado sem apagar
    // base/custos que o Pedro já editou.
    function aoReceberDadosCompra() {
        try {
            if (!COMPRA.dados) return;
            if (COMPRA.selecionado) {
                const nome = nomeAparelhoCompra(COMPRA.selecionado);
                const atualizado = (COMPRA.dados.aparelhos || [])
                    .find(ap => nomeAparelhoCompra(ap) === nome);
                if (atualizado) COMPRA.selecionado = atualizado;
                renderizarCardCompra();
                return;
            }
            if (COMPRA.modeloDetectado &&
                (COMPRA.buscaTexto === COMPRA.modeloDetectado || !COMPRA.buscaTexto)) {
                const ap = encontrarAparelhoCompra(COMPRA.dados.aparelhos, COMPRA.modeloDetectado);
                if (ap) { aplicarSelecaoCompra(ap); return; }
            }
            renderizarCardCompra();
        } catch (e) { /* painel é acessório */ }
    }

    // ---- DOM do painel ----
    function garantirPainelCompra() {
        let painel = document.getElementById('painel-compra-mp');
        if (painel) return painel;
        if (!document.body) return null;
        painel = document.createElement('div');
        painel.id = 'painel-compra-mp';
        painel.style.cssText = `
            position: fixed; top: 80px; left: 378px;
            width: ${PAINEL_COMPRA_LARGURA}px; height: 540px;
            max-width: calc(100vw - 16px); max-height: calc(100vh - 16px);
            z-index: 1000000; background: #242526; color: #e4e6eb;
            border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,0.6);
            font-family: Segoe UI, sans-serif; display: none;
            flex-direction: column; border: 1px solid #4c1d95;
            overflow: hidden; box-sizing: border-box;
        `;
        painel.innerHTML = `
            <style>
                #painel-compra-mp button { transition: filter .15s ease, background .15s ease; }
                #painel-compra-mp button:hover { filter: brightness(1.15); }
                #painel-compra-mp input:focus { outline: 1px solid #7c3aed !important; border-color: #7c3aed !important; }
                #painel-compra-mp ::-webkit-scrollbar { width: 8px; }
                #painel-compra-mp ::-webkit-scrollbar-thumb { background: #4c1d95; border-radius: 4px; }
                #painel-compra-mp ::-webkit-scrollbar-track { background: transparent; }
                /* v0.57.20: coluna flex rolável — filho NÃO encolhe pra
                   caber, transborda e rola. Sem isso a lista expandida
                   de vereditos era esmagada a altura zero (só o botão
                   Limpar aparecia). */
                #compra-conteudo > * { flex-shrink: 0; }
                #compra-historico .compra-historico-caixa > * { flex-shrink: 0; }
                #painel-compra-mp .compra-resultado-item:hover,
                #painel-compra-mp .compra-resultado-item[data-ativo="true"] { background: #3b0764 !important; }
            </style>
            <div style="padding: 8px 10px; background: linear-gradient(135deg, #3b0764 0%, #1c1e21 75%); border-bottom: 2px solid #7c3aed; display: flex; justify-content: space-between; align-items: center; user-select: none; flex-shrink: 0;">
                <span style="font-size: 13px; font-weight: bold; color: #e4e6eb;">📊 Compra</span>
                <span style="display: flex; gap: 6px; align-items: center;">
                    <button id="compra-btn-atualizar" title="Atualizar dados do Radar agora (ignora o cache de 24h)" style="background: #3a3b3c; border: 1px solid #4c1d95; color: #e4e6eb; font-size: 10px; font-weight: bold; padding: 3px 8px; border-radius: 6px; cursor: pointer;">↻ Atualizar</button>
                    <button id="compra-btn-fechar" title="Fechar painel de compra" style="background: none; border: none; color: #b0b3b8; font-size: 14px; cursor: pointer; padding: 2px 4px;">✕</button>
                </span>
            </div>
            <div id="compra-busca-wrap" style="position: relative; padding: 8px 8px 0 8px; flex-shrink: 0;">
                <input type="text" id="compra-busca" placeholder="Buscar aparelho (ex.: iPhone 11, Moto G54)" autocomplete="off"
                    style="width: 100%; background: #1c1e21; border: 1px solid #3e4042; border-radius: 6px; color: #fff; font-size: 12px; padding: 6px 8px; outline: none; box-sizing: border-box;">
                <div id="compra-resultados" style="display: none; position: absolute; left: 8px; right: 8px; top: calc(100% + 2px); background: #1c1e21; border: 1px solid #4c1d95; border-radius: 6px; box-shadow: 0 8px 24px rgba(0,0,0,0.6); max-height: 260px; overflow-y: auto; z-index: 5;"></div>
            </div>
            <div id="compra-status-dados" style="padding: 4px 10px 0 10px; font-size: 10px; color: #8a8d91; line-height: 1.4; flex-shrink: 0;"></div>
            <div id="compra-conteudo" style="flex: 1 1 auto; min-height: 0; padding: 8px; overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 8px;">
                <div id="compra-card"></div>
                <div id="compra-calc"></div>
                <div id="compra-historico"></div>
            </div>
        `;
        document.body.appendChild(painel);

        const inputBusca = painel.querySelector('#compra-busca');
        ['keydown', 'keyup', 'keypress'].forEach(ev =>
            inputBusca.addEventListener(ev, (e) => {
                e.stopPropagation();
                if (ev !== 'keydown') return;
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    moverIndiceResultadosCompra(e.key === 'ArrowDown' ? 1 : -1);
                } else if (e.key === 'Enter') {
                    e.preventDefault();
                    const ap = COMPRA.resultados[COMPRA.indiceAtivo] ||
                        encontrarAparelhoCompra(COMPRA.dados ? COMPRA.dados.aparelhos : [], inputBusca.value);
                    if (ap) { COMPRA.buscaManual = true; aplicarSelecaoCompra(ap); }
                } else if (e.key === 'Escape') {
                    esconderResultadosCompra();
                }
            }));
        inputBusca.addEventListener('input', () => {
            COMPRA.buscaManual = true;
            COMPRA.buscaTexto = inputBusca.value;
            if (COMPRA.selecionado &&
                normalizarBuscaCompra(inputBusca.value) !== normalizarBuscaCompra(nomeAparelhoCompra(COMPRA.selecionado))) {
                // Editou a busca: card antigo sai, mas base/custos/marcados
                // ficam pra calculadora manual não perder o que já tinha.
                COMPRA.selecionado = null;
                renderizarCardCompra();
                renderizarHistoricoCompra();
                atualizarResultadoCompra();
            }
            mostrarResultadosCompra();
        });
        inputBusca.addEventListener('focus', () => mostrarResultadosCompra());

        painel.querySelector('#compra-btn-fechar').onclick = () =>
            executarModulo('painelCompra', 'painel de compra', () => alternarPainelCompra(false));
        painel.querySelector('#compra-btn-atualizar').onclick = () =>
            executarModulo('painelCompra', 'painel de compra', () => carregarDadosCompra(true));

        if (!COMPRA.listenersLigados) {
            COMPRA.listenersLigados = true;
            window.addEventListener('resize', () => {
                try { posicionarPainelCompra(); } catch (e) { /* acessório */ }
            });
            document.addEventListener('click', (e) => {
                try {
                    const wrap = document.getElementById('compra-busca-wrap');
                    if (wrap && !wrap.contains(e.target)) esconderResultadosCompra();
                } catch (err) { /* acessório */ }
            });
        }
        return painel;
    }

    function mostrarResultadosCompra() {
        const caixa = document.getElementById('compra-resultados');
        if (!caixa) return;
        if (!COMPRA.dados) {
            caixa.innerHTML = `<div style="padding: 8px; font-size: 11px; color: #b0b3b8;">${COMPRA.carregando ? 'Carregando dados do Radar…' : 'Sem dados do Radar ainda — veja o aviso acima do card.'}</div>`;
            caixa.style.display = 'block';
            COMPRA.resultados = [];
            COMPRA.indiceAtivo = -1;
            return;
        }
        COMPRA.resultados = buscarAparelhosCompra(COMPRA.dados.aparelhos, COMPRA.buscaTexto, 12);
        COMPRA.indiceAtivo = COMPRA.resultados.length ? 0 : -1;
        if (!COMPRA.resultados.length) {
            caixa.innerHTML = '<div style="padding: 8px; font-size: 11px; color: #b0b3b8;">Nenhum aparelho encontrado na base do Radar.</div>';
            caixa.style.display = 'block';
            return;
        }
        caixa.innerHTML = COMPRA.resultados.map((ap, i) => {
            const mini = [];
            if (ap.vendidos30d !== null && ap.vendidos30d !== undefined) mini.push(`${formatarNumeroBR(ap.vendidos30d)} vendidos`);
            if (ap.mediana !== null && ap.mediana !== undefined) mini.push(`mediana ${reaisAvaliacao(ap.mediana)}`);
            if (!mini.length && ap.antutu !== null && ap.antutu !== undefined) mini.push(`AnTuTu ${formatarNumeroBR(ap.antutu)}`);
            return `<button type="button" class="compra-resultado-item" data-indice="${i}" data-ativo="${i === COMPRA.indiceAtivo ? 'true' : 'false'}"
                style="display: flex; justify-content: space-between; gap: 8px; width: 100%; text-align: left; background: transparent; border: none; border-bottom: 1px solid #2c2d2e; color: #e4e6eb; font-size: 12px; padding: 6px 8px; cursor: pointer; box-sizing: border-box;">
                <span>${esc(nomeAparelhoCompra(ap))}</span>
                <span style="color: #8a8d91; font-size: 10px; white-space: nowrap;">${esc(mini.join(' · '))}</span>
            </button>`;
        }).join('');
        caixa.style.display = 'block';
        caixa.querySelectorAll('.compra-resultado-item').forEach(btn => {
            btn.addEventListener('mousedown', (e) => {
                e.preventDefault();
                const ap = COMPRA.resultados[parseInt(btn.dataset.indice, 10)];
                if (ap) { COMPRA.buscaManual = true; aplicarSelecaoCompra(ap); }
            });
        });
    }

    function moverIndiceResultadosCompra(delta) {
        const caixa = document.getElementById('compra-resultados');
        if (!caixa || caixa.style.display === 'none' || !COMPRA.resultados.length) return;
        COMPRA.indiceAtivo = Math.max(0, Math.min(COMPRA.resultados.length - 1, COMPRA.indiceAtivo + delta));
        caixa.querySelectorAll('.compra-resultado-item').forEach((btn, i) => {
            btn.setAttribute('data-ativo', i === COMPRA.indiceAtivo ? 'true' : 'false');
            if (i === COMPRA.indiceAtivo) btn.scrollIntoView({ block: 'nearest' });
        });
    }

    function esconderResultadosCompra() {
        const caixa = document.getElementById('compra-resultados');
        if (caixa) caixa.style.display = 'none';
        COMPRA.indiceAtivo = -1;
    }

    function renderizarStatusCompra() {
        const el = document.getElementById('compra-status-dados');
        if (!el) return;
        const partes = [];
        if (COMPRA.carregando) partes.push('⏳ Buscando dados do Radar…');
        if (COMPRA.erroDados) partes.push('⚠️ ' + COMPRA.erroDados);
        if (!partes.length && COMPRA.dados && COMPRA.dados.geradoEm) {
            partes.push(`Dados do Radar de ${formatarDataDadosCompra(COMPRA.dados.geradoEm)}`);
        }
        el.textContent = partes.join(' ');
        el.style.display = partes.length ? 'block' : 'none';
        el.style.color = COMPRA.erroDados ? '#e6a100' : '#8a8d91';
    }

    function linhaCardCompra(rotulo, valorHtml) {
        return `<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px; padding: 4px 0; border-bottom: 1px solid #2c2d2e;">
            <span style="color: #b0b3b8; font-size: 11px; flex-shrink: 0;">${esc(rotulo)}</span>
            <span style="text-align: right; font-size: 12px; font-weight: bold; color: #e4e6eb;">${valorHtml}</span>
        </div>`;
    }

    function renderizarCardCompra() {
        const card = document.getElementById('compra-card');
        if (!card) return;
        const ap = COMPRA.selecionado;
        if (!ap) {
            const texto = COMPRA.buscaTexto && COMPRA.buscaTexto.trim()
                ? `“${esc(COMPRA.buscaTexto.trim())}” não está selecionado na base — escolha um resultado da busca ou use a calculadora manual abaixo.`
                : 'Busque um aparelho pra ver AnTuTu, custo de tela e vendidos. A calculadora abaixo funciona manual também.';
            card.innerHTML = `<div style="background: #1c1e21; border: 1px dashed #3e4042; border-radius: 8px; padding: 10px; font-size: 11px; color: #b0b3b8; line-height: 1.5;">${texto}</div>`;
            return;
        }
        let antutuHtml;
        if (ap.antutu === null || ap.antutu === undefined) {
            antutuHtml = '<span style="color: #8a8d91; font-weight: normal;">sem dado</span>';
        } else {
            const faixa = faixaAntutuCompra(ap.antutu);
            const faixaHtml = faixa
                ? ` <span style="color: ${faixa.cor}; font-size: 11px; border: 1px solid ${faixa.cor}; border-radius: 999px; padding: 0 6px; white-space: nowrap;">${esc(faixa.nome)}</span>`
                : '';
            const origemHtml = ap.antutu_origem === 'chipset'
                ? ' <span style="color: #8a8d91; font-weight: normal; font-size: 10px;">(típico do chipset)</span>'
                : '';
            antutuHtml = `${esc(formatarNumeroBR(ap.antutu))} <span style="color: #8a8d91; font-weight: normal; font-size: 10px;">v10</span>${faixaHtml}${origemHtml}`;
        }
        let telaHtml;
        if (!ap.tela || ap.tela.preco === null || ap.tela.preco === undefined) {
            telaHtml = '<span style="color: #8a8d91; font-weight: normal;">sem dado na lista CS</span>';
        } else {
            const detalhes = [ap.tela.tipo, ap.tela.descricao].filter(Boolean).join(' · ');
            telaHtml = `${esc(reaisAvaliacao(ap.tela.preco))} <span style="color: #8a8d91; font-weight: normal; font-size: 10px;">CS mais barata (sugestão)</span>` + `${detalhes ? ` <span style="color: #b0b3b8; font-weight: normal; font-size: 11px;">${esc(detalhes)}</span>` : ''}`;
        }
        let vendidosHtml;
        const temQtd = ap.vendidos30d !== null && ap.vendidos30d !== undefined;
        const temMediana = ap.mediana !== null && ap.mediana !== undefined;
        if (!temQtd && !temMediana) {
            vendidosHtml = '<span style="color: #8a8d91; font-weight: normal;">sem dado</span>';
        } else {
            const qtd = temQtd ? `${formatarNumeroBR(ap.vendidos30d)} em 30 dias` : 'sem dado';
            const mediana = temMediana ? `mediana ${reaisAvaliacao(ap.mediana)}` : 'mediana sem dado';
            vendidosHtml = `${esc(qtd)} <span style="color: #b0b3b8; font-weight: normal; font-size: 11px;">· ${esc(mediana)}</span>`;
        }
        const geradoEm = COMPRA.dados && COMPRA.dados.geradoEm
            ? `<div style="font-size: 9px; color: #8a8d91; text-align: right; padding-top: 4px;">dados de ${esc(formatarDataDadosCompra(COMPRA.dados.geradoEm))}</div>`
            : '';
        card.innerHTML = `
            <div style="background: #1c1e21; border: 1px solid #4c1d95; border-radius: 8px; padding: 8px 10px;">
                <div style="font-size: 14px; font-weight: bold; color: #fff;">${esc(nomeAparelhoCompra(ap))}</div>
                ${ap.marca ? `<div style="font-size: 10px; color: #a78bfa; padding-bottom: 2px;">${esc(ap.marca)}</div>` : ''}
                ${linhaCardCompra('AnTuTu', antutuHtml)}
                ${linhaCardCompra('Tela', telaHtml)}
                ${linhaCardCompra('Vendidos', vendidosHtml)}
                ${geradoEm}
            </div>`;
    }

    function persistirEstadoCompra(modeloForcado) {
        if (!COMPRA.urlItem) return;
        const anterior = obterEstadoAvaliacaoItem(COMPRA.urlItem);
        // Explorar outro modelo na calculadora não grava esse modelo
        // como sendo o do anúncio (contaminação que fazia o painel
        // reabrir com aparelho velho): só modelo detectado do anúncio,
        // o anterior correspondente, ou o forçado pelo salvar explícito.
        const modelo = modeloForcado || COMPRA.modeloDetectado ||
            ((anterior && anterior.modelo && compraCorrespondeAoItem()) ? anterior.modelo : '') ||
            (compraCorrespondeAoItem() ? modeloConfigCompra() : '');
        salvarEstadoAvaliacaoItem(COMPRA.urlItem, { modelo, marcados: Array.from(COMPRA.marcados) });
    }

    // Persiste SÓ o que o Pedro editou (v0.57.44): sugestão CS/mediana
    // não editada nunca vira padrão do modelo. Valor editado fica salvo
    // por modelo, pré-carrega na próxima avaliação e sobe pro Neon
    // (base + ficha de peças) com debounce.
    function persistirConfigCompra() {
        const modelo = modeloConfigCompra();
        if (!modelo || !COMPRA.camposEditados.size) return;
        const cfg = configModeloAvaliacao(modelo);
        let mudou = false;
        if (COMPRA.camposEditados.has('base')) {
            const novaBase = COMPRA.base === '' ? '' : numeroAvaliacao(COMPRA.base);
            if (String(cfg.base ?? '') !== String(novaBase ?? '')) {
                cfg.base = novaBase;
                cfg.baseAtualizadoEm = new Date().toISOString();
                COMPRA.baseSugerida = false;
                mudou = true;
            }
        }
        cfg.custos = Object.assign({}, cfg.custos || {});
        cfg.nomes = Object.assign({}, cfg.nomes || {});
        COMPRA.camposEditados.forEach(campo => {
            if (campo === 'base') return;
            if (campo.startsWith('nome:')) {
                const id = campo.slice(5);
                const nome = String((COMPRA.nomes || {})[id] || '').trim();
                if (nome) { if (cfg.nomes[id] !== nome) { cfg.nomes[id] = nome; mudou = true; } }
                else if (cfg.nomes[id] !== undefined) { delete cfg.nomes[id]; mudou = true; }
                return;
            }
            const valor = COMPRA.custos[campo];
            if (valor === '' || valor === null || valor === undefined) {
                if (cfg.custos[campo] !== undefined) { delete cfg.custos[campo]; mudou = true; }
            } else {
                const n = numeroAvaliacao(valor);
                if (cfg.custos[campo] !== n) { cfg.custos[campo] = n; mudou = true; }
                if (campo === 'tela') COMPRA.telaSugeridaCS = null;
            }
        });
        if (!mudou) return;
        cfg.atualizadoEm = new Date().toISOString();
        salvarConfigModeloAvaliacao(modelo, cfg);
        try { agendarSyncMotor('ficha', 2500); } catch (e) { /* acessório */ }
    }


    // v0.57.47: opções de tela da CS CELL (lista de dezembro/2026, mesma
    // base da Calculadora standalone) embutidas compactas:
    // chave "marca|modelo" -> [marca/variante, tipo, aro, preço, regra|fora|indefinido].
    // Regra não esconde opção: fora da regra aparece sinalizada, mas não
    // entra na conta; padrão continua o valor salvo dele / o que segue a regra.
    const TELAS_CS_HELPER = {"samsung|galaxy a01":[[null,"lcd",null,38.0,"regra"],["Diamonds","lcd",null,50.0,"regra"],[null,"lcd","com aro",50.0,"regra"],["Vibe","lcd","com aro",75.0,"regra"]],"samsung|galaxy a01 core":[[null,"lcd",null,42.0,"regra"],["Diamonds","lcd",null,50.0,"regra"],[null,"lcd","com aro",55.0,"regra"],["ZL","lcd","com aro",60.0,"regra"]],"samsung|galaxy a02":[[null,"lcd",null,40.0,"regra"],["Inoox","lcd",null,50.0,"regra"],[null,"lcd","com aro",50.0,"regra"],["ZL","lcd","com aro",65.0,"regra"]],"samsung|galaxy a02s":[[null,"lcd",null,35.0,"regra"],[null,"lcd","com aro",50.0,"regra"],["Titan","lcd",null,55.0,"regra"],["ZL","lcd","com aro",65.0,"regra"],["Vibe/Titan","lcd","com aro",75.0,"regra"]],"samsung|galaxy a03":[[null,"lcd","com aro",50.0,"regra"],["ZL/Diamonds","lcd","com aro",75.0,"regra"]],"samsung|galaxy a03s":[[null,"lcd",null,35.0,"regra"],[null,"lcd","com aro",50.0,"regra"],["Titan","lcd",null,55.0,"regra"],["Diamonds","lcd","com aro",75.0,"regra"],["ZL","lcd","com aro",80.0,"regra"]],"samsung|galaxy a03core":[[null,"lcd",null,40.0,"regra"],[null,"lcd","com aro",50.0,"regra"],["Titan","lcd",null,55.0,"regra"],["Inox","lcd",null,60.0,"regra"],["Diamonds","lcd","com aro",75.0,"regra"]],"samsung|galaxy a04":[[null,"lcd",null,60.0,"regra"],[null,"lcd","com aro",70.0,"regra"]],"samsung|galaxy a04e":[[null,"lcd",null,35.0,"regra"],[null,"lcd",null,38.0,"regra"],["Titan","lcd",null,55.0,"regra"],["Titan","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["ZL/Vibe","lcd","com aro",75.0,"regra"]],"samsung|galaxy a04s":[[null,"lcd",null,50.0,"regra"],["Diamonds/ZL","lcd",null,60.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["Tyrus","lcd","com aro",75.0,"regra"]],"samsung|galaxy a05":[[null,"lcd",null,46.0,"regra"],["Inoox/Titan","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Titan/Diamonds","lcd","com aro",75.0,"regra"]],"samsung|galaxy a05s":[[null,"lcd",null,50.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Inoox/Vibe","lcd",null,65.0,"regra"],["ZL","lcd","com aro",75.0,"regra"],["Diamonds/Titan","lcd","com aro",80.0,"regra"]],"samsung|galaxy a06 4g":[[null,"lcd",null,45.0,"regra"],["Titan/Vibe/ZL","lcd",null,55.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["ZL","lcd","com aro",75.0,"regra"],["Tyrus","lcd","com aro",85.0,"regra"]],"samsung|galaxy a06 5g":[[null,"lcd",null,55.0,"regra"],["Diamonds/ZL","lcd",null,60.0,"regra"],["Tyrus","lcd","com aro",90.0,"regra"]],"samsung|galaxy a07":[[null,"lcd",null,50.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Inoox","lcd",null,65.0,"regra"],["ZL/Titan","lcd","com aro",80.0,"regra"]],"samsung|galaxy a07 5g":[[null,"lcd",null,50.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["ZL","lcd",null,65.0,"regra"],["Inoox","lcd",null,65.0,"regra"],["ZL/Titan","lcd","com aro",80.0,"regra"]],"samsung|galaxy a5 2016":[[null,"oled",null,130.0,"regra"],[null,"lcd",null,80.0,"fora"]],"samsung|galaxy a5 2017":[[null,"oled",null,150.0,"regra"]],"samsung|galaxy a6 plus":[[null,"oled",null,130.0,"regra"],[null,"lcd",null,80.0,"fora"]],"samsung|galaxy a7 2016":[[null,"oled",null,160.0,"regra"],[null,"lcd",null,80.0,"fora"]],"samsung|galaxy a7 2017":[[null,"oled",null,160.0,"regra"],["Inox","lcd",null,90.0,"fora"]],"samsung|galaxy a7 2018":[[null,"oled",null,160.0,"regra"],[null,"lcd",null,70.0,"fora"]],"samsung|galaxy a7 18":[["Tyrus","oled","com aro",200.0,"regra"]],"samsung|galaxy a8":[[null,"oled",null,190.0,"regra"],[null,"lcd",null,75.0,"fora"]],"samsung|galaxy a8plus":[[null,"oled",null,170.0,"regra"],[null,"lcd",null,80.0,"fora"]],"samsung|galaxy a9s":[[null,"oled",null,170.0,"regra"],["Nac","oled","com aro",220.0,"regra"]],"samsung|galaxy a10e":[["Vivid baba","lcd","com aro",85.0,"regra"]],"samsung|galaxy a10":[[null,"lcd",null,38.0,"regra"],[null,"lcd","com aro",44.0,"regra"],["Titan/ Inoxx","lcd",null,50.0,"regra"],["ZL","lcd","com aro",65.0,"regra"],["Diamonds","lcd","com aro",70.0,"regra"]],"samsung|galaxy a10s":[[null,"lcd",null,45.0,"regra"],["ZL","lcd",null,50.0,"regra"],[null,"lcd","com aro",50.0,"regra"],["Diamonds","lcd",null,55.0,"regra"],["ZL","lcd","com aro",60.0,"regra"],["Diamonds","lcd","com aro",70.0,"regra"]],"samsung|galaxy a11":[[null,"lcd",null,44.0,"regra"],["Diamonds","lcd",null,55.0,"regra"],[null,"lcd","com aro",55.0,"regra"],["ZL","lcd","com aro",65.0,"regra"],["Titan","lcd","com aro",75.0,"regra"]],"samsung|galaxy a12":[[null,"lcd","com aro",50.0,"regra"],["VIBE/ Titan","lcd","com aro",70.0,"regra"]],"samsung|galaxy a13 4g":[[null,"lcd",null,50.0,"regra"],[null,"lcd","com aro",55.0,"regra"],["ZL","lcd",null,60.0,"regra"],["ZL","lcd","com aro",70.0,"regra"],["Tyrus","lcd","com aro",75.0,"regra"]],"samsung|galaxy a13 5g":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,55.0,"regra"],["ZL","lcd","com aro",70.0,"regra"]],"samsung|galaxy a14 4g":[[null,"lcd",null,60.0,"regra"],[null,"lcd","com aro",75.0,"regra"]],"samsung|galaxy a14 5g":[[null,"lcd",null,45.0,"regra"],["Inoox/VIBE","lcd",null,60.0,"regra"],[null,"lcd","com aro",65.0,"regra"],["Vibe/Diamond/ZL","lcd","com aro",75.0,"regra"]],"samsung|galaxy a15":[["Vibe","oled",null,170.0,"regra"],["Vibe/ZL","oled","com aro",190.0,"regra"],[null,"lcd",null,50.0,"fora"],["Titan/Diamonds","lcd",null,60.0,"fora"],[null,"lcd","com aro",60.0,"fora"],["Titan Tled","lcd","com aro",80.0,"fora"],["ZL","lcd","com aro",100.0,"fora"]],"samsung|galaxy a16 5g":[[null,"lcd",null,60.0,"indefinido"],["Titan",null,null,65.0,"indefinido"],[null,null,"com aro",65.0,"indefinido"],["Tled/Diamonds/Inoxx 4G","lcd","com aro",90.0,"indefinido"],["Diamonds 5G","lcd","com aro",90.0,"indefinido"],["Vibe/ZL",null,"com aro",100.0,"indefinido"]],"samsung|galaxy a16 4g":[["imagem Menor","oled",null,160.0,"regra"],["Diamonds/Titan/ZL","oled",null,185.0,"regra"],["Vibe/Titan","oled","com aro",240.0,"regra"],[null,"lcd",null,60.0,"fora"],["Titan","lcd",null,65.0,"fora"],[null,"lcd","com aro",65.0,"fora"],["Tled/Diamonds/Inoxx 4G","lcd","com aro",90.0,"fora"],["Diamonds 5G","lcd","com aro",90.0,"fora"],["Vibe/ZL","lcd","com aro",100.0,"fora"]],"samsung|galaxy a20":[[null,"oled","com aro",90.0,"regra"],[null,"oled","com aro",110.0,"regra"],[null,"lcd","com aro",50.0,"fora"],["Tled ZL/Titan","lcd","com aro",75.0,"fora"]],"samsung|galaxy a20s":[[null,"lcd",null,50.0,"regra"],["ZL/Titan","lcd",null,55.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Diamonds","lcd","com aro",80.0,"regra"]],"samsung|galaxy a21s":[[null,"lcd",null,45.0,"regra"],[null,"lcd","com aro",55.0,"regra"],["ZL/ Titan","lcd",null,60.0,"regra"],["Diamonds/Inoxx","lcd","com aro",75.0,"regra"]],"samsung|galaxy a22 4g":[[null,"oled","com aro",140.0,"regra"],["Titan","oled","com aro",150.0,"regra"],[null,"lcd","com aro",60.0,"fora"],["Titan","lcd","com aro",80.0,"fora"],["Inox","lcd","com aro",90.0,"fora"]],"samsung|galaxy a22 5g":[[null,"lcd",null,60.0,"regra"],[null,"lcd","com aro",65.0,"regra"]],"samsung|galaxy a23 4g a235":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],[null,"lcd",null,65.0,"regra"],["Titan/ZL","lcd","com aro",75.0,"regra"]],"samsung|galaxy a23 4g":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],[null,"lcd",null,65.0,"regra"],["Titan/ZL","lcd","com aro",75.0,"regra"]],"samsung|galaxy a23 5g":[["Titan","lcd","com aro",75.0,"regra"]],"samsung|galaxy a24":[["ZL","oled","com aro",220.0,"regra"],[null,"lcd","com aro",80.0,"fora"],["Titan","lcd","com aro",90.0,"fora"]],"samsung|galaxy a25":[["ZL/Vibe","oled","com aro",220.0,"regra"],["ZL","lcd","com aro",100.0,"fora"]],"samsung|galaxy a26":[[null,"oled","com aro",190.0,"regra"],[null,"lcd","com aro",90.0,"fora"],["ZL","lcd","com aro",110.0,"fora"]],"samsung|galaxy a50":[["Titan/ZL","oled","com aro",80.0,"regra"],["Inox","oled","com aro",85.0,"regra"],[null,"oled","com aro",100.0,"regra"],[null,"oled","com aro",110.0,"regra"],["Diamon","oled","com aro",140.0,"regra"],[null,"lcd","sem aro",40.0,"fora"],[null,"lcd","com aro",55.0,"fora"]],"samsung|galaxy a30s":[[null,"oled","com aro",100.0,"regra"],[null,"oled","com aro",130.0,"regra"],["Tyrus/Vibe","oled","com aro",140.0,"regra"],[null,"lcd",null,40.0,"fora"],[null,"lcd","com aro",55.0,"fora"],["Tled Titan","lcd","com aro",80.0,"fora"],["Inox","lcd","com aro",90.0,"fora"]],"samsung|galaxy a31":[[null,"oled","com aro",140.0,"regra"],["Diamonds","oled","com aro",160.0,"regra"],[null,"lcd","com aro",55.0,"fora"],["Titan/ VIBE","lcd","com aro",90.0,"fora"]],"samsung|galaxy a32 4g":[["Titan/ZL","oled","com aro",150.0,"regra"],[null,"lcd","com aro",60.0,"fora"],["Tled Titan/Inoxx/Vibe","lcd","com aro",85.0,"fora"]],"samsung|galaxy a32 5g":[[null,"lcd","com aro",75.0,"regra"],["Diamante","lcd","com aro",90.0,"regra"]],"samsung|galaxy a33":[["Zl","oled","com aro",180.0,"regra"],[null,"lcd","com aro",80.0,"fora"],["Diamonds Titan","lcd","com aro",110.0,"fora"]],"samsung|galaxy a34":[["Diamonds","oled","com aro",220.0,"regra"],["ZL","oled","com aro",230.0,"regra"],["Tled Diamonds/ZL","lcd","com aro",100.0,"fora"],["Inox","lcd","com aro",110.0,"fora"]],"samsung|galaxy a35":[["Vibe/ZL","oled","com aro",240.0,"regra"],["Tled Diamonds","lcd","com aro",100.0,"fora"],["Inox","lcd","com aro",120.0,"fora"]],"samsung|galaxy a36":[["Vibe","oled","com aro",200.0,"regra"],["ZL/Inox","lcd","com aro",110.0,"fora"]],"samsung|galaxy a51":[["Menor","oled","com aro",120.0,"regra"],["Diamonds/ZL","oled","com aro",160.0,"regra"],[null,"lcd",null,50.0,"fora"],[null,"lcd","com aro",60.0,"fora"],["ZL / Inoox/Vibe","lcd","com aro",85.0,"fora"]],"samsung|galaxy a52":[["Diamonds","oled","com aro",180.0,"regra"],[null,"lcd",null,80.0,"fora"],[null,"lcd","com aro",90.0,"fora"],["Titan/ZL","lcd","com aro",110.0,"fora"]],"samsung|galaxy a53":[["Nacional","oled","com aro",250.0,"regra"],[null,"lcd","com aro",80.0,"fora"],["Diamond","lcd","com aro",100.0,"fora"],["Inox","lcd","com aro",120.0,"fora"]],"samsung|galaxy a54":[["Diamonds/Vibe","oled","com aro",210.0,"regra"],[null,"lcd","com aro",85.0,"fora"],["Tled Inox","lcd","com aro",120.0,"fora"]],"samsung|galaxy a55":[["ZL/Vibe/Diamonds","oled","com aro",210.0,"regra"],[null,"lcd","com aro",100.0,"fora"],["Tled Inox/Vibe","lcd","com aro",120.0,"fora"]],"samsung|galaxy a56":[["Diamonds/Vibe","oled","com aro",230.0,"regra"],["ZL","oled","com aro",250.0,"regra"],[null,"lcd","com aro",110.0,"fora"],["Tled Inox","lcd","com aro",120.0,"fora"]],"samsung|galaxy a70":[["Vibe","oled","com aro",100.0,"regra"],["Menor","oled","com aro",130.0,"regra"],["Nacional","oled","com aro",190.0,"regra"],[null,"lcd",null,60.0,"fora"],[null,"lcd","com aro",75.0,"fora"]],"samsung|galaxy a71":[["Aro Grosso","oled","com aro",120.0,"regra"],["Diamonds","oled","com aro",170.0,"regra"],[null,"lcd","com aro",70.0,"fora"],["Tled ZL","lcd","com aro",90.0,"fora"],["Diamonds","lcd","com aro",95.0,"fora"]],"samsung|galaxy a72":[["Titan/Diamonds","oled","com aro",190.0,"regra"],[null,"lcd","com aro",80.0,"fora"],["Inox","lcd","com aro",110.0,"fora"]],"samsung|galaxy a73":[["Tyrus","oled","com aro",220.0,"regra"],[null,"lcd","com aro",90.0,"fora"],["ZL","lcd","com aro",110.0,"fora"]],"samsung|galaxy a80":[[null,"oled",null,280.0,"regra"]],"samsung|galaxy a90":[[null,"oled",null,150.0,"regra"]],"samsung|galaxy m12":[[null,"lcd",null,40.0,"regra"],[null,"lcd","com aro",50.0,"regra"],["Diamonds","lcd","com aro",90.0,"regra"]],"samsung|galaxy m13":[[null,"lcd",null,50.0,"regra"],["ZL","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Titan","lcd","com aro",75.0,"regra"]],"samsung|galaxy m14":[[null,"lcd",null,60.0,"regra"],["ZL","lcd",null,65.0,"regra"],[null,"lcd","com aro",75.0,"regra"]],"samsung|galaxy m15":[[null,null,"com aro",190.0,"indefinido"],["Titan",null,"com aro",190.0,"indefinido"],["Tled ZL","lcd","com aro",85.0,"fora"]],"samsung|galaxy m20":[[null,"lcd",null,55.0,"regra"],["ZL","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["ZL","lcd","com aro",65.0,"regra"]],"samsung|galaxy m21s m31":[[null,"lcd",null,55.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Diamonds","lcd","com aro",90.0,"regra"]],"samsung|galaxy m30":[[null,"oled",null,130.0,"regra"],[null,"oled","com aro",140.0,"regra"],["Titan","oled","com aro",150.0,"regra"],[null,"lcd",null,55.0,"fora"],[null,"lcd","com aro",60.0,"fora"],["Diamonds","lcd","com aro",90.0,"fora"]],"samsung|galaxy m22":[[null,"oled","com aro",140.0,"regra"],["ZL","oled","com aro",150.0,"regra"],[null,"lcd","com aro",75.0,"fora"],["Tled","lcd","com aro",85.0,"fora"]],"samsung|galaxy m23":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],["Tyrus","lcd","com aro",85.0,"regra"],["Diamonds","lcd","com aro",100.0,"regra"]],"samsung|galaxy m32":[[null,"oled","com aro",140.0,"regra"],["Tyrus","oled","com aro",170.0,"regra"],[null,"lcd","com aro",80.0,"fora"],["TLeD ZL","lcd","com aro",85.0,"fora"]],"samsung|galaxy m33":[[null,"lcd",null,50.0,"regra"]],"samsung|galaxy m34":[["ZL","oled","com aro",220.0,"regra"],[null,"lcd","com aro",75.0,"fora"],["Tled ZL","lcd","com aro",110.0,"fora"]],"samsung|galaxy m35":[[null,"oled","com aro",null,"regra"],["Tled ZL/Diamonds","lcd","com aro",110.0,"fora"]],"samsung|galaxy m36":[["Tled","lcd","com aro",120.0,"regra"]],"samsung|galaxy m51":[["Vibe","oled","com aro",90.0,"regra"],[null,"oled",null,100.0,"regra"],["Imagem menor","oled","com aro",150.0,"regra"],["ZL imagem maior","oled","com aro",190.0,"regra"],[null,"lcd","com aro",75.0,"fora"]],"samsung|galaxy m52":[["Titan/Vibe","oled","com aro",190.0,"regra"],[null,"lcd",null,65.0,"fora"],[null,"lcd","com aro",75.0,"fora"],["Diamonds","lcd","com aro",100.0,"fora"]],"samsung|galaxy m53":[["Titan","oled","com aro",190.0,"regra"],[null,"lcd","com aro",75.0,"fora"],["Tled Diamonds","lcd","com aro",110.0,"fora"]],"samsung|galaxy m54":[["Titan","oled","com aro",200.0,"regra"],["ZL","oled","com aro",220.0,"regra"],[null,"lcd","com aro",80.0,"fora"],["ZL","lcd","com aro",100.0,"fora"]],"samsung|galaxy m55":[["Titan","oled","com aro",200.0,"regra"],["TLed ZL","lcd","com aro",100.0,"fora"],["Diamonds","lcd","com aro",120.0,"fora"]],"samsung|galaxy m62":[["Diamonds","oled","com aro",190.0,"regra"],[null,"lcd","com aro",75.0,"fora"],["Diamonds","lcd","com aro",100.0,"fora"]],"samsung|galaxy j120":[[null,"lcd",null,55.0,"indefinido"]],"samsung|galaxy j2":[[null,"lcd",null,55.0,"indefinido"]],"samsung|galaxy j2 pro":[[null,null,null,95.0,"indefinido"],[null,"lcd",null,60.0,"fora"]],"samsung|galaxy j2core":[[null,"lcd",null,40.0,"regra"],["Vivid","lcd",null,45.0,"regra"]],"samsung|galaxy j3":[[null,"lcd",null,50.0,"indefinido"]],"samsung|galaxy j4":[[null,"oled",null,100.0,"regra"],[null,"lcd",null,45.0,"fora"],["Inox","lcd",null,60.0,"fora"]],"samsung|galaxy j4plus":[[null,"lcd",null,45.0,"regra"],["Inox","lcd",null,55.0,"regra"]],"samsung|galaxy j5":[[null,"oled",null,110.0,"regra"],[null,"lcd",null,50.0,"fora"]],"samsung|galaxy j5 prime":[[null,"lcd",null,40.0,"regra"]],"samsung|galaxy j5 metal":[[null,"oled",null,95.0,"regra"],[null,"lcd",null,60.0,"fora"]],"samsung|galaxy j5 pro":[[null,"oled",null,80.0,"regra"],[null,"lcd",null,50.0,"fora"]],"samsung|galaxy j6":[[null,"oled",null,120.0,"regra"],[null,"lcd",null,45.0,"fora"],["Inox","lcd",null,60.0,"fora"]],"samsung|galaxy j7 prime":[[null,"lcd",null,40.0,"regra"],["Diamonds","lcd",null,55.0,"regra"]],"samsung|galaxy j7prime2":[[null,"lcd",null,60.0,"regra"]],"samsung|galaxy j7 metal":[[null,"oled",null,90.0,"regra"],[null,"lcd",null,60.0,"fora"]],"samsung|galaxy j7":[[null,"oled",null,95.0,"regra"],[null,"lcd",null,50.0,"fora"]],"samsung|galaxy j7pro":[[null,"oled",null,100.0,"regra"],[null,"lcd",null,60.0,"fora"],["Inoox","lcd",null,70.0,"fora"]],"samsung|galaxy j8":[[null,"oled",null,160.0,"regra"],[null,"lcd",null,45.0,"fora"],["Inoox","lcd",null,70.0,"fora"]],"samsung|galaxy s3":[["top","lcd","com aro",130.0,"regra"]],"samsung|galaxy s7":[[null,"oled","com aro",400.0,"regra"]],"samsung|galaxy s8":[["Ori Diamonds","oled",null,520.0,"regra"]],"samsung|galaxy s8 plus":[[null,"oled","com aro",520.0,"regra"]],"samsung|galaxy s9":[[null,"oled",null,540.0,"regra"]],"samsung|galaxy s9plus":[["Diamonds","oled","com aro",450.0,"regra"],[null,"lcd",null,240.0,"fora"]],"samsung|galaxy s10":[["Nacional","oled","com aro",700.0,"regra"],[null,"lcd","com aro",230.0,"fora"]],"samsung|galaxy s10e":[[null,"lcd",null,290.0,"fora"],[null,"lcd","com aro",700.0,"fora"]],"samsung|galaxy s10 lite":[["Nacional","oled",null,750.0,"regra"]],"samsung|galaxy s10 plus":[[null,"oled","com aro",800.0,"regra"],[null,"lcd","com aro",220.0,"fora"]],"samsung|galaxy s20 fe":[[null,"oled",null,170.0,"regra"],["Diamonds","oled",null,180.0,"regra"],[null,"lcd","com aro",100.0,"fora"],["ZL","lcd","com aro",110.0,"fora"]],"samsung|galaxy s20":[[null,"oled","com aro",600.0,"regra"],[null,"lcd","com aro",230.0,"fora"]],"samsung|galaxy s20 plus":[["ZL","oled","com aro",440.0,"regra"],["Diamonds Soft","oled","com aro",480.0,"regra"],[null,"lcd","com aro",230.0,"fora"]],"samsung|galaxy s20 ultra":[["Diamonds","oled",null,550.0,"regra"],[null,"lcd",null,290.0,"fora"]],"samsung|galaxy s21":[["Diamonds/ZL","oled",null,500.0,"regra"],["Nacional","oled",null,800.0,"regra"],[null,"lcd",null,230.0,"fora"]],"samsung|galaxy s21 plus":[["Diamonds","oled",null,500.0,"regra"],[null,"lcd",null,240.0,"fora"]],"samsung|galaxy s21fe":[["Vibe","oled","com aro",260.0,"regra"],["Inox","oled","com aro",280.0,"regra"],["Tled","lcd","com aro",120.0,"fora"]],"samsung|galaxy s21 ultra":[["Soft Diamonds","oled",null,530.0,"regra"],["Nac","oled",null,1000.0,"regra"],[null,"lcd",null,320.0,"fora"]],"samsung|galaxy s22":[[null,"oled",null,800.0,"regra"],[null,"lcd",null,280.0,"fora"]],"samsung|galaxy s22 plus":[["Soft Diamonds","oled",null,500.0,"regra"],["ZL","lcd",null,300.0,"fora"]],"samsung|galaxy s22 ultra":[["ZL/Diamond Soft","oled","com aro",550.0,"regra"],[null,"lcd","com aro",280.0,"fora"]],"samsung|galaxy s23":[["Soft","oled","com aro",750.0,"regra"],[null,"lcd","com aro",290.0,"fora"]],"samsung|galaxy s23 ultra":[["Diamonds","oled","com aro",580.0,"regra"],[null,"lcd","com aro",280.0,"fora"]],"samsung|galaxy s23fe":[["tyrus","oled",null,260.0,"regra"],["Nacional","oled",null,600.0,"regra"],["Tled","lcd",null,130.0,"fora"]],"samsung|galaxy s23 plus":[["Diamonds","oled",null,500.0,"regra"],[null,"lcd",null,280.0,"fora"]],"samsung|galaxy s24":[["ZL","oled","com aro",800.0,"regra"],["Diamonds","oled","com aro",850.0,"regra"],[null,"lcd","com aro",330.0,"fora"]],"samsung|galaxy s24 fe":[[null,null,null,320.0,"indefinido"],["ZL Tled","lcd",null,170.0,"fora"]],"samsung|galaxy s24plus":[["Diamonds","oled","com aro",550.0,"regra"]],"samsung|galaxy s24 ultra":[["Diamonds","oled",null,600.0,"regra"],[null,"lcd",null,290.0,"fora"]],"samsung|galaxy s25":[["Soft","oled","com aro",900.0,"regra"],[null,"lcd","com aro",470.0,"fora"]],"samsung|galaxy s25 fe":[["soft","oled",null,700.0,"regra"]],"samsung|galaxy s25 ultra":[[null,"oled","com aro",800.0,"regra"]],"samsung|galaxy note 10":[[null,"oled","com aro",900.0,"regra"],[null,"lcd",null,290.0,"fora"]],"samsung|galaxy note 10plus":[[null,"oled","com aro",460.0,"regra"],[null,"lcd","com aro",290.0,"fora"]],"samsung|galaxy note 10lite":[[null,"oled","com aro",550.0,"regra"]],"samsung|galaxy note 20":[[null,"oled","com aro",460.0,"regra"],[null,"lcd",null,290.0,"fora"]],"samsung|galaxy note 20ultra":[["Soft","oled","com aro",600.0,"regra"],[null,"lcd","com aro",290.0,"fora"]],"motorola|moto g1":[[null,"lcd",null,65.0,"regra"]],"motorola|moto g2":[[null,"lcd",null,65.0,"regra"]],"motorola|moto g3":[[null,"lcd",null,65.0,"regra"]],"motorola|moto g4 play":[[null,"lcd",null,70.0,"regra"]],"motorola|moto g4 plus":[[null,"lcd","com aro",100.0,"regra"]],"motorola|moto g5":[[null,"lcd",null,55.0,"regra"],["baba","lcd",null,60.0,"regra"]],"motorola|moto g5s":[[null,"lcd",null,50.0,"regra"]],"motorola|moto g5 plus":[[null,"lcd",null,50.0,"regra"]],"motorola|moto g5s plus":[[null,"lcd",null,55.0,"regra"]],"motorola|moto g5g":[[null,"lcd",null,60.0,"regra"],[null,"lcd","com aro",120.0,"regra"]],"motorola|moto g5g plus":[["Nac","oled","com aro",180.0,"regra"],[null,"lcd",null,75.0,"fora"]],"motorola|moto g6":[[null,"lcd",null,70.0,"regra"],["Inox","lcd","com aro",90.0,"regra"]],"motorola|moto g6 play":[[null,"lcd",null,50.0,"regra"],["baba","lcd",null,60.0,"regra"],[null,"lcd","com aro",75.0,"regra"]],"motorola|moto g6 plus":[[null,"lcd",null,65.0,"regra"]],"motorola|moto g7 play":[[null,"lcd",null,50.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["ZL","lcd","com aro",75.0,"regra"]],"motorola|moto g7 power":[[null,"lcd",null,55.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["ZL","lcd","com aro",80.0,"regra"]],"motorola|moto g8":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,65.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["Titan","lcd","com aro",85.0,"regra"]],"motorola|moto g8plus":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],[null,"lcd","com aro",75.0,"regra"],["Diamonds","lcd","com aro",110.0,"regra"]],"motorola|moto g8 play":[[null,"lcd",null,45.0,"regra"],["ZL","lcd",null,60.0,"regra"],[null,"lcd","com aro",75.0,"regra"],["ZL","lcd","com aro",80.0,"regra"],["Diamond","lcd","com aro",90.0,"regra"]],"motorola|moto g8 power":[[null,"lcd",null,60.0,"regra"],["ZL/Diamonds","lcd",null,70.0,"regra"],[null,"lcd","com aro",85.0,"regra"],["ZL","lcd","com aro",95.0,"regra"],["Vibe","lcd","com aro",100.0,"regra"]],"motorola|moto g8 power lite":[[null,"lcd",null,50.0,"regra"],["Inoxx","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Diamonds","lcd","com aro",70.0,"regra"]],"motorola|moto g9 power":[[null,"lcd",null,60.0,"regra"],[null,"lcd","com aro",65.0,"regra"],["Inox","lcd",null,70.0,"regra"],["ZL","lcd","com aro",75.0,"regra"]],"motorola|moto g9 plus":[[null,"lcd",null,60.0,"regra"],["Diamonds/Zl","lcd",null,65.0,"regra"],[null,"lcd","com aro",75.0,"regra"],["Diamonds","lcd","com aro",85.0,"regra"]],"motorola|gpower":[[null,"lcd",null,120.0,"regra"]],"motorola|moto g14":[[null,"lcd",null,50.0,"regra"],["ZL","lcd",null,60.0,"regra"],[null,"lcd","com aro",65.0,"regra"],["Inox","lcd",null,70.0,"regra"],["ZL","lcd","com aro",75.0,"regra"],["Diamonds","lcd","com aro",80.0,"regra"]],"motorola|moto g06":[[null,"lcd",null,60.0,"regra"],["Vibe/Diamonds","lcd",null,65.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["ZL","lcd","com aro",85.0,"regra"]],"motorola|moto g17":[[null,"lcd",null,65.0,"regra"]],"motorola|moto g22":[[null,"lcd",null,50.0,"regra"],[null,"lcd","com aro",55.0,"regra"],["ZL/Inox","lcd",null,60.0,"regra"],["Diamonds/Titan","lcd","com aro",75.0,"regra"]],"motorola|moto g31":[[null,"oled",null,130.0,"regra"],["ZL","oled","com aro",170.0,"regra"],["Diamonds","oled","com aro",190.0,"regra"],[null,"lcd",null,50.0,"fora"],["Inox","lcd",null,60.0,"fora"],[null,"lcd","com aro",60.0,"fora"],["Titan","lcd","com aro",80.0,"fora"],["Inox","lcd","com aro",90.0,"fora"]],"motorola|moto g41":[[null,"oled",null,130.0,"regra"],["Titan/ZL","oled","com aro",165.0,"regra"],[null,"lcd","com aro",65.0,"fora"],["Diamonds/ZL","lcd","com aro",80.0,"fora"]],"motorola|moto g32":[[null,"lcd",null,50.0,"regra"],["ZL","lcd",null,65.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["Vibe","lcd","com aro",80.0,"regra"]],"motorola|moto g34":[[null,"lcd",null,50.0,"regra"],["Inoox","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Vibe/ZL","lcd","com aro",75.0,"regra"]],"motorola|moto g35":[[null,"lcd",null,50.0,"regra"],["Titan","lcd",null,60.0,"regra"],["ZL","lcd",null,70.0,"regra"],[null,"lcd","com aro",75.0,"regra"],["Inox","lcd",null,80.0,"regra"],["ZL/Titan","lcd","com aro",85.0,"regra"]],"motorola|moto g37":[["ZL","lcd",null,90.0,"regra"]],"motorola|moto g42":[["Diamonds","oled","com aro",180.0,"regra"],[null,"oled","com aro",190.0,"regra"],[null,"lcd",null,60.0,"fora"],[null,"lcd","com aro",65.0,"fora"],["ZL","lcd","com aro",80.0,"fora"]],"motorola|moto g45":[[null,"lcd",null,80.0,"regra"]],"motorola|moto g50 4g":[[null,"lcd",null,85.0,"regra"]],"motorola|moto g50 5g":[[null,"lcd",null,60.0,"regra"],["ZL","lcd",null,65.0,"regra"],[null,"lcd","com aro",75.0,"regra"]],"motorola|moto g51":[[null,"lcd",null,55.0,"regra"],["Diamonds/Vibe","lcd",null,60.0,"regra"],[null,"lcd","com aro",100.0,"regra"]],"motorola|moto g52":[["ZL","oled",null,170.0,"regra"],["Diamonds","oled",null,180.0,"regra"],[null,"oled","com aro",185.0,"regra"],["Diamonds","oled","com aro",195.0,"regra"],[null,"lcd",null,60.0,"fora"],["Vibe","lcd",null,70.0,"fora"],[null,"lcd",null,75.0,"fora"],["Diamonds/Inox","lcd",null,85.0,"fora"]],"motorola|moto g53":[[null,"lcd",null,50.0,"regra"],["Titan/Inoox","lcd",null,60.0,"regra"],["Titan","lcd","com aro",80.0,"regra"]],"motorola|moto g54":[[null,"lcd",null,50.0,"regra"],["ZL","lcd",null,60.0,"regra"],["Inox","lcd",null,70.0,"regra"],["Titan","lcd",null,70.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["ZL","lcd","com aro",80.0,"regra"]],"motorola|moto g55":[[null,"lcd",null,50.0,"regra"],[null,"lcd",null,55.0,"regra"],["Titan","lcd",null,70.0,"regra"]],"motorola|moto g56":[["ZL","lcd",null,70.0,"regra"]],"motorola|moto g60":[[null,"lcd",null,55.0,"regra"],["Diamonds/Vibe","lcd",null,60.0,"regra"],[null,"lcd","com aro",65.0,"regra"],["ZL/Vibe","lcd","com aro",90.0,"regra"]],"motorola|moto g60s":[[null,"lcd",null,55.0,"regra"],["Diamonds/Vibe","lcd",null,60.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["Titan","lcd","com aro",80.0,"regra"]],"motorola|moto g62":[[null,"lcd",null,60.0,"regra"],["ZL","lcd",null,70.0,"regra"],["Tyrus","lcd","com aro",90.0,"regra"]],"motorola|moto g64":[[null,"lcd",null,50.0,"regra"],["Titan","lcd",null,70.0,"regra"],[null,"lcd","com aro",85.0,"regra"]],"motorola|moto g71":[[null,"oled",null,130.0,"regra"],["Diamonds","oled","com aro",170.0,"regra"],[null,"lcd",null,50.0,"fora"],["Inox","lcd",null,60.0,"fora"],[null,"lcd","com aro",70.0,"fora"],["Diamonds","lcd","com aro",80.0,"fora"],["Inox","lcd","com aro",90.0,"fora"]],"motorola|moto g73":[[null,"lcd",null,50.0,"regra"],["ZL","lcd",null,65.0,"regra"],[null,"lcd","com aro",80.0,"regra"],["Diamonds","lcd","com aro",110.0,"regra"]],"motorola|moto g75":[[null,"lcd",null,60.0,"regra"],[null,"lcd","com aro",130.0,"regra"]],"motorola|moto g84":[["Nac Diamonds","oled","com aro",200.0,"regra"],["Diamonds","oled","com aro",230.0,"regra"],["Nacional","oled","com aro",240.0,"regra"],[null,"lcd",null,65.0,"fora"],[null,"lcd","com aro",80.0,"fora"],["Inox","lcd","com aro",100.0,"fora"]],"motorola|moto g85":[["Diamonds/Titan","oled",null,210.0,"regra"],[null,"lcd",null,100.0,"fora"]],"motorola|moto g86":[[null,"oled",null,230.0,"regra"],[null,"oled","com aro",300.0,"regra"]],"motorola|moto g100":[["ZL","lcd",null,70.0,"regra"],[null,"lcd","com aro",200.0,"regra"]],"motorola|moto g200":[[null,"lcd",null,75.0,"regra"],[null,"lcd","com aro",150.0,"regra"]],"motorola|moto e1":[[null,"lcd",null,50.0,"regra"]],"motorola|moto e20":[[null,"lcd",null,50.0,"regra"],["ZL/Inox","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["ZL","lcd","com aro",70.0,"regra"],["Diamonds/Titan","lcd","com aro",75.0,"regra"]],"motorola|moto e4":[[null,"lcd",null,60.0,"regra"]],"motorola|moto e4 plus":[[null,"lcd",null,50.0,"regra"]],"motorola|moto e5 play":[[null,"lcd",null,50.0,"regra"],[null,"lcd","com aro",80.0,"regra"]],"motorola|moto e5 plus":[[null,"lcd",null,50.0,"regra"],[null,"lcd","com aro",60.0,"regra"]],"motorola|moto e6 play":[[null,"lcd",null,45.0,"regra"],["Inoox","lcd",null,50.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["ZL","lcd","com aro",65.0,"regra"]],"motorola|moto e6 plus":[[null,"lcd",null,45.0,"regra"],["Inoox","lcd",null,50.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["ZL","lcd","com aro",65.0,"regra"],["Diamonds","lcd","com aro",75.0,"regra"]],"motorola|moto e6s":[[null,"lcd",null,50.0,"regra"],["Inoox","lcd",null,55.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["ZL","lcd","com aro",65.0,"regra"]],"motorola|moto e6i":[[null,"lcd","com aro",65.0,"regra"],["Titan","lcd","com aro",75.0,"regra"]],"motorola|moto e7":[[null,"lcd",null,40.0,"regra"],[null,"lcd","com aro",55.0,"regra"],["Diamonds/ZL","lcd",null,55.0,"regra"],["ZL","lcd","com aro",70.0,"regra"],["Titan","lcd","com aro",75.0,"regra"]],"motorola|moto e7 power":[[null,"lcd",null,40.0,"regra"],["Diamonds/ZL","lcd",null,55.0,"regra"],[null,"lcd","com aro",55.0,"regra"],["Diamonds","lcd","com aro",75.0,"regra"]],"motorola|moto e7plus":[[null,"lcd",null,45.0,"regra"],[null,"lcd","com aro",50.0,"regra"],["ZL/Diamonds","lcd",null,55.0,"regra"],["ZL","lcd","com aro",70.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["Diamonds","lcd","com aro",75.0,"regra"]],"motorola|moto e13":[[null,"lcd",null,45.0,"regra"],["Titan","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["ZL","lcd","com aro",70.0,"regra"],["Titan","lcd","com aro",75.0,"regra"]],"motorola|moto e14":[["Diamonds","lcd",null,55.0,"regra"]],"motorola|moto e22":[[null,"lcd",null,45.0,"regra"],[null,"lcd","com aro",55.0,"regra"],["Inox","lcd",null,60.0,"regra"],["Diamonds/ZL","lcd","com aro",75.0,"regra"]],"motorola|moto e32":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,55.0,"regra"],[null,"lcd","com aro",60.0,"regra"]],"motorola|edge":[[null,"oled","sem aro",370.0,"regra"]],"motorola|edge 20 20 pro":[["ZL/Diamonds","oled",null,220.0,"regra"],["Vibe","oled","com aro",390.0,"regra"],[null,"lcd",null,90.0,"fora"]],"motorola|edge20 lite":[["ZL","oled",null,200.0,"regra"],["Titan","oled","com aro",240.0,"regra"],[null,"lcd",null,80.0,"fora"],[null,"lcd","com aro",90.0,"fora"]],"motorola|edge 20 fusion":[[null,"oled",null,null,"regra"]],"motorola|edge30":[[null,"oled",null,170,"regra"],["Titan","oled",null,200.0,"regra"],["Titan/ZL","oled","com aro",260.0,"regra"],[null,"lcd",null,65.0,"fora"],["Inox","lcd",null,100.0,"fora"]],"motorola|edge30 pro":[[null,"oled",null,240.0,"regra"]],"motorola|edge30 neo":[["ZL","oled","com aro",290.0,"regra"],["Tyrus","oled","com aro",380.0,"regra"],[null,"lcd",null,90.0,"fora"],["ZL","lcd","com aro",130.0,"fora"]],"motorola|edge30 ultra":[["Nac","oled",null,350.0,"regra"]],"motorola|edge30 fusion":[[null,"oled",null,280.0,"regra"],["ZL","oled","com aro",350.0,"regra"],["Diamonds","oled",null,null,"regra"]],"motorola|edge 40":[["Titan/Diamonds","oled",null,210.0,"regra"],["ZL","oled","com aro",290.0,"regra"]],"motorola|edge40 neo":[["Titan/Nac","oled",null,220.0,"regra"],["Diamonds","oled",null,230.0,"regra"],["ZL","oled","com aro",280.0,"regra"],[null,"lcd",null,85.0,"fora"]],"motorola|edge50fusion":[["Diamonds/Vibe","oled",null,210.0,"regra"],["Tyrus/Diamonds","oled","com aro",240.0,"regra"],[null,"lcd",null,100.0,"fora"]],"motorola|edge50 pro":[["Diamonds/ZL","oled",null,210.0,"regra"],["Nacional","oled",null,230.0,"regra"],[null,"oled","com aro",240.0,"regra"]],"motorola|edge50 neo":[["Diamonds","oled",null,240.0,"regra"],["Vibe","oled","com aro",300.0,"regra"]],"motorola|edge50ultra":[[null,"oled",null,280.0,"regra"],["Nacional","oled",null,340.0,"regra"]],"motorola|edge 60":[[null,"lcd",null,90.0,"indefinido"]],"motorola|edge 60pro":[["Nac","oled",null,220.0,"regra"]],"motorola|edge 60neo":[["ZL","oled",null,300.0,"regra"]],"motorola|edge70":[["Diamonds",null,null,290.0,"indefinido"]],"motorola|moto one":[[null,"lcd",null,50.0,"regra"],["ZL/Titan","lcd",null,60.0,"regra"],[null,"lcd","com aro",65.0,"regra"],["ZL/Titan","lcd","com aro",80.0,"regra"]],"motorola|moto one fusion":[[null,"lcd",null,50.0,"regra"],["ZL","lcd",null,55.0,"regra"],["Titan","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["ZL","lcd","com aro",70.0,"regra"]],"motorola|one fusion plus":[[null,"lcd",null,55.0,"regra"],["Titan","lcd",null,60.0,"regra"],["ZL","lcd","com aro",70.0,"regra"]],"motorola|one hyper":[[null,"lcd",null,60.0,"regra"],["Titan","lcd",null,70.0,"regra"],[null,"lcd","com aro",null,"regra"]],"motorola|one zoom":[["ZL","oled",null,130.0,"regra"],["Tyrus","oled",null,170.0,"regra"]],"motorola|one makro":[[null,"lcd",null,55.0,"regra"]],"motorola|x2":[[null,"lcd",null,110.0,"regra"]],"motorola|x4":[[null,"lcd",null,85.0,"regra"]],"motorola|z play":[[null,"oled",null,120.0,"regra"],[null,"lcd",null,90.0,"fora"]],"motorola|z2 play":[["Inox","oled",null,150.0,"regra"],[null,"lcd",null,75.0,"fora"]],"motorola|z3 play":[[null,"oled",null,160.0,"regra"]],"xiaomi|redmi go":[[null,"lcd",null,85.0,"regra"]],"xiaomi|redmi a2":[[null,"lcd","com aro",70.0,"regra"]],"xiaomi|redmi a3":[[null,"lcd",null,50.0,"regra"],["Diamonds/ZL","lcd",null,60.0,"regra"],["Diamonds/ZL","lcd","com aro",75.0,"regra"]],"xiaomi|redmi a5":[[null,"lcd",null,50.0,"regra"],["Diamonds/Vibe","lcd",null,60.0,"regra"],["ZL","lcd","com aro",75.0,"regra"]],"xiaomi|redmi a7pro":[["ZL","lcd",null,70.0,"regra"]],"xiaomi|redmi 5plus":[[null,"lcd",null,65.0,"regra"]],"xiaomi|redmi 5a":[[null,"lcd",null,60.0,"regra"]],"xiaomi|redmi 6a":[[null,"lcd",null,60.0,"regra"],[null,"lcd","com aro",70.0,"regra"]],"xiaomi|redmi 7":[[null,"lcd",null,55.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["ZL","lcd","com aro",75.0,"regra"]],"xiaomi|redmi 7a":[[null,"lcd",null,60.0,"regra"],[null,"lcd","com aro",70.0,"regra"]],"xiaomi|redmi 9":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Titan","lcd","com aro",75.0,"regra"]],"xiaomi|redmi 9a":[[null,"lcd",null,45.0,"regra"],["Diamonds/ZL","lcd",null,55.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Vibe","lcd","com aro",75.0,"regra"]],"xiaomi|redmi 9c":[[null,"lcd",null,45.0,"regra"],["Diamonds/ZL","lcd",null,55.0,"regra"],[null,"lcd","com aro",60.0,"regra"]],"xiaomi|redmi 9t":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],["ZL","lcd","com aro",80.0,"regra"]],"xiaomi|redmi 10":[[null,"lcd",null,55.0,"regra"],["Diamonds","lcd",null,65.0,"regra"],["Baba","lcd","com aro",100.0,"regra"]],"xiaomi|redmi 10 5g":[[null,"lcd",null,50.0,"regra"]],"xiaomi|redmi 10a":[[null,"lcd",null,45.0,"regra"],["Diamonds/ZL","lcd",null,55.0,"regra"],[null,"lcd","com aro",70.0,"regra"]],"xiaomi|redmi 10c":[[null,"lcd",null,50.0,"regra"],["Diamonds/ZL","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Diamonds","lcd","com aro",80.0,"regra"]],"xiaomi|redmi 11prime":[[null,"lcd",null,75.0,"regra"]],"xiaomi|redmi 12":[[null,"lcd",null,50.0,"regra"],["Diamonds/ZL","lcd",null,60.0,"regra"],[null,"lcd","com aro",65.0,"regra"],["Inoxx","lcd",null,75.0,"regra"],["Diamonds/ZL","lcd","com aro",80.0,"regra"]],"xiaomi|redmi 12c":[[null,"lcd",null,50.0,"regra"],["ZL/Diamonds","lcd",null,60.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["Diamonds/Titan","lcd","com aro",80.0,"regra"]],"xiaomi|redmi 13":[[null,"lcd","com aro",60.0,"regra"],["Vibe/Titan","lcd","com aro",80.0,"regra"]],"xiaomi|redmi 13c":[[null,"lcd",null,45.0,"regra"],["Diamonds/ZL","lcd",null,55.0,"regra"],[null,"lcd","com aro",65.0,"regra"],["Diamonds","lcd","com aro",80.0,"regra"]],"xiaomi|redmi 14c":[[null,"lcd",null,46.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["ZL","lcd","com aro",80.0,"regra"],["Titan","lcd","com aro",90.0,"regra"]],"xiaomi|redmi 15c":[[null,"lcd",null,60.0,"regra"],["ZL/Diamonds","lcd",null,70.0,"regra"],[null,"lcd","com aro",75.0,"regra"],["ZL","lcd","com aro",80.0,"regra"],["Diamonds","lcd","com aro",85.0,"regra"]],"xiaomi|redmi 17":[["ZL","lcd",null,75.0,"regra"],["Inox","lcd",null,100.0,"regra"],["ZL","lcd","com aro",140.0,"regra"]],"xiaomi|redmi note 5a":[[null,"lcd",null,80.0,"regra"]],"xiaomi|redmi note 5plus":[[null,"lcd",null,75.0,"regra"]],"xiaomi|redmi note 6 pro":[[null,"lcd",null,70.0,"regra"],[null,"lcd","com aro",90.0,"regra"]],"xiaomi|redmi note7":[[null,"lcd",null,45.0,"regra"],["Diamonds/ZL","lcd",null,55.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["ZL","lcd","com aro",70.0,"regra"]],"xiaomi|redmi note8":[[null,"lcd",null,40.0,"regra"],["ZL/Diamonds","lcd",null,55.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["ZL","lcd","com aro",80.0,"regra"],["Diamonds","lcd","com aro",90.0,"regra"]],"xiaomi|redmi note8t":[[null,"lcd",null,50.0,"regra"],["ZL","lcd",null,60.0,"regra"],["ZL","lcd","com aro",100.0,"regra"]],"xiaomi|redmi note 8pro":[[null,"lcd",null,50.0,"regra"],[null,"lcd","com aro",80.0,"regra"],["Vibe","lcd","com aro",85.0,"regra"]],"xiaomi|redmi note9":[[null,"lcd",null,50.0,"regra"],["Titan","lcd",null,60.0,"regra"],[null,"lcd","com aro",65.0,"regra"],["Titan","lcd","com aro",80.0,"regra"]],"xiaomi|redmi note 9t":[[null,"lcd",null,60.0,"regra"]],"xiaomi|redmi note 10 4g":[["Titan","oled",null,130.0,"regra"],[null,"oled","com aro",135.0,"regra"],["Diamonds","oled","com aro",140.0,"regra"],[null,"oled","com aro",145.0,"regra"],["Diamonds","oled","com aro",150.0,"regra"],[null,"lcd",null,50.0,"fora"],[null,"lcd","com aro",55.0,"fora"],["Tled Titan/Diamond","lcd","com aro",75.0,"fora"]],"xiaomi|redmi note10 5g":[[null,"lcd",null,60.0,"regra"],["ZL","lcd","com aro",75.0,"regra"],["Titan","lcd","com aro",85.0,"regra"]],"xiaomi|redmi note 10pro 5g":[[null,"lcd",null,70.0,"regra"],[null,"lcd","com aro",100.0,"regra"]],"xiaomi|redmi note 11 4g":[[null,"oled","com aro",140.0,"regra"],["Diamonds","oled","com aro",150.0,"regra"],[null,"oled","com aro",150.0,"regra"],["ZL/Diamonds","oled","com aro",170.0,"regra"],[null,"lcd",null,55.0,"fora"],[null,"lcd","com aro",60.0,"fora"],["ZL/Diamonds/Vibe","lcd","com aro",80.0,"fora"]],"xiaomi|redmi note 11 5g":[[null,"lcd",null,60.0,"regra"],[null,"lcd","com aro",80.0,"regra"],["Titan","lcd","com aro",90.0,"regra"]],"xiaomi|redmi note11pro 4g":[["ZL/Diamonds","oled",null,150.0,"regra"],["ZL","oled","com aro",180.0,"regra"],["Diamonds","oled","com aro",190.0,"regra"],[null,"lcd",null,65.0,"fora"],[null,"lcd","com aro",75.0,"fora"],["ZL","lcd","com aro",85.0,"fora"],[null,"lcd","com aro",100.0,"fora"]],"xiaomi|redmi note 12 4g":[[null,"oled","com aro",140.0,"regra"],["Diamonds","oled","com aro",150.0,"regra"],["ZL/Diamonds","oled","com aro",170.0,"regra"],[null,"lcd",null,50.0,"fora"],[null,"lcd","com aro",60.0,"fora"],["Diamonds","lcd","com aro",85.0,"fora"]],"xiaomi|redmi note 12 5g":[[null,"oled","com aro",180.0,"regra"],["Tyrus ZL","oled","com aro",210.0,"regra"],[null,"lcd",null,60.0,"fora"],[null,"lcd","com aro",80.0,"fora"],["Titan/ZL","lcd","com aro",90.0,"fora"]],"xiaomi|redmi note12s":[[null,"oled","com aro",190.0,"regra"]],"xiaomi|redmi note 12pro 4g":[[null,"oled",null,190.0,"regra"],["Titan","oled","com aro",220.0,"regra"],[null,"lcd","com aro",80.0,"fora"],["Diamonds","lcd","com aro",90.0,"fora"]],"xiaomi|redmi note 12pro 5g":[["Diamonds","oled","com aro",180.0,"regra"],[null,"oled","com aro",200.0,"regra"],[null,"lcd",null,70.0,"fora"],[null,"lcd","com aro",80.0,"fora"],["ZL","lcd","com aro",100.0,"fora"]],"xiaomi|redmi note 13 4g":[[null,"oled","com aro",130.0,"regra"],["Titan C/Bio","oled","com aro",140.0,"regra"],["ZL/Diamonds","oled","com aro",200.0,"regra"],[null,"lcd",null,60.0,"fora"],["Titan","lcd",null,70.0,"fora"],[null,"lcd","com aro",80.0,"fora"],["Diamonds","lcd","com aro",90.0,"fora"]],"xiaomi|redmi note 13 5g":[[null,"oled","com aro",190.0,"regra"],["Diamonds","oled","com aro",260.0,"regra"],[null,"lcd",null,70.0,"fora"],["ZL","lcd","com aro",110.0,"fora"]],"xiaomi|redmi note 13pro 4g":[["Nacional Diamonds","oled",null,190.0,"regra"],[null,"oled",null,210.0,"regra"],["ZL","oled",null,220.0,"regra"],["Asugar","oled","com aro",240.0,"regra"],[null,"lcd",null,90.0,"fora"],["Vibe","lcd",null,160.0,"fora"]],"xiaomi|redmi note 13pro 5g":[[null,"oled",null,200.0,"regra"],["Diamonds","oled",null,210.0,"regra"],[null,"oled","com aro",260.0,"regra"],[null,"lcd",null,70.0,"fora"]],"xiaomi|redmi note 13pro plus":[[null,"oled","com aro",210.0,"regra"],[null,"oled","com aro",270.0,"regra"],[null,"lcd",null,80.0,"fora"],[null,"lcd","com aro",140.0,"fora"]],"xiaomi|redmi note 14 4g":[["Diamonds/Titan","oled",null,190.0,"regra"],["ZL","lcd","com aro",100.0,"fora"],["Titan","lcd","com aro",110.0,"fora"]],"xiaomi|redmi note 14 5g":[["Diamonds/Titan","oled",null,190.0,"regra"]],"xiaomi|redmi note 14 pro plus":[[null,"oled",null,210.0,"regra"]],"xiaomi|redmi note 15":[[null,"lcd",null,75.0,"indefinido"],["Diamonds",null,null,80.0,"indefinido"],[null,null,"com aro",100.0,"indefinido"],["ZL",null,"com aro",130.0,"indefinido"]],"xiaomi|redmi note 15 4g":[["Vibe","oled",null,230.0,"regra"],[null,"oled","com aro",330.0,"regra"]],"xiaomi|redmi note 15 5g":[["Vibe","oled",null,230.0,"regra"],[null,"oled","com aro",380.0,"regra"]],"xiaomi|redmi note 15pro 5g":[[null,"oled",null,230.0,"regra"],["vibe","oled","com aro",290.0,"regra"],[null,"lcd",null,85.0,"fora"]],"xiaomi|redmi note 15pro plus":[[null,"lcd",null,100.0,"indefinido"]],"xiaomi|mi play":[[null,"lcd",null,80.0,"regra"]],"xiaomi|mi a2 lite":[[null,"lcd",null,70.0,"regra"],[null,"lcd","com aro",80.0,"regra"],["ZL","lcd","com aro",90.0,"regra"]],"xiaomi|mi a3":[[null,"oled","com aro",150.0,"regra"],["Vibe","oled","com aro",180.0,"regra"],["ZL","oled","com aro",190.0,"regra"],[null,"lcd",null,65.0,"fora"],[null,"lcd","com aro",100.0,"fora"]],"xiaomi|mi 6pro":[[null,"lcd",null,70.0,"regra"]],"xiaomi|mi 8 lite":[[null,"lcd",null,50.0,"regra"],["Titan","lcd",null,60.0,"regra"],[null,"lcd","com aro",75.0,"regra"],["Inox","lcd","com aro",100.0,"regra"]],"xiaomi|mi 8":[[null,"oled",null,120.0,"regra"],[null,"oled","com aro",130.0,"regra"]],"xiaomi|mi 9":[[null,"oled",null,150.0,"regra"],[null,"lcd",null,95.0,"fora"]],"xiaomi|mi 9t":[[null,"oled",null,220.0,"regra"],["Diamonds","oled","com aro",220.0,"regra"],[null,"lcd",null,75.0,"fora"]],"xiaomi|mi 9t pro":[[null,"oled",null,200.0,"regra"]],"xiaomi|mi 9se":[[null,"oled",null,170.0,"regra"],[null,"oled","com aro",260.0,"regra"],[null,"lcd",null,100.0,"fora"]],"xiaomi|mi 9lite":[[null,"oled",null,160.0,"regra"],[null,"oled","com aro",190.0,"regra"],[null,"lcd",null,85.0,"fora"]],"xiaomi|mi 10ultra":[[null,"oled",null,190.0,"regra"]],"xiaomi|mi 10lite":[[null,"oled",null,200.0,"regra"],[null,"lcd",null,100.0,"fora"]],"xiaomi|mi note 10lite":[[null,null,null,320.0,"indefinido"]],"xiaomi|mi 10t":[["Vivid","lcd","com aro",150.0,"regra"]],"xiaomi|mi 11lite":[[null,"oled","com aro",250.0,"regra"],["Titan","oled","com aro",260.0,"regra"],["Vibe","oled","com aro",280.0,"regra"],["Titan/Inoxx","lcd",null,90.0,"fora"],["Inoxx","lcd","com aro",130.0,"fora"]],"xiaomi|mi11t":[[null,"oled",null,190.0,"regra"],[null,"oled","com aro",290.0,"regra"],[null,"lcd",null,85.0,"fora"]],"xiaomi|mi 11ultra":[[null,"oled",null,450.0,"regra"]],"xiaomi|mi 12":[[null,"oled",null,280.0,"regra"]],"xiaomi|mi 12x":[[null,"oled",null,280.0,"regra"]],"xiaomi|mi12lite":[[null,"oled",null,230.0,"regra"],[null,"lcd",null,90.0,"fora"]],"xiaomi|mi12t":[[null,"oled",null,240.0,"regra"],["ZL","oled",null,250.0,"regra"]],"xiaomi|mi13t":[[null,"oled",null,250.0,"regra"]],"xiaomi|mi 13 lite":[[null,"oled",null,270.0,"regra"]],"poco|poco f1":[[null,"lcd",null,60.0,"regra"],["ZL","lcd",null,65.0,"regra"],[null,"lcd","com aro",90.0,"regra"]],"poco|poco f2pro":[[null,null,null,110.0,"indefinido"]],"poco|poco f3 gt":[[null,"oled","com aro",240.0,"regra"]],"poco|poco f4 gt":[["Nacional","oled","com aro",450.0,"regra"],[null,"lcd",null,80.0,"fora"]],"poco|poco f5":[[null,"oled",null,190.0,"regra"],[null,"oled","com aro",240.0,"regra"],[null,"lcd",null,85.0,"fora"]],"poco|poco f5 pro":[[null,"oled","com aro",320.0,"regra"],[null,"lcd",null,80.0,"fora"],[null,"lcd","com aro",130.0,"fora"]],"poco|poco f6":[[null,"oled",null,190.0,"regra"]],"poco|poco f7":[[null,"oled",null,350.0,"regra"]],"poco|poco f7pro":[[null,"oled",null,350.0,"regra"]],"poco|poco f11":[[null,"lcd",null,100.0,"regra"]],"poco|poco c3":[[null,"lcd",null,65.0,"regra"]],"poco|poco c31":[[null,"lcd",null,65.0,"regra"]],"poco|poco c55":[[null,"lcd",null,70.0,"regra"]],"poco|poco c65":[[null,"lcd",null,70.0,"regra"]],"poco|poco c71":[[null,"lcd",null,60.0,"regra"],[null,"lcd","com aro",90.0,"regra"]],"poco|poco m3":[[null,"lcd",null,50.0,"regra"],["Diamond","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["ZL","lcd","com aro",80.0,"regra"]],"poco|poco m3 pro":[[null,"lcd",null,60.0,"regra"],["Titan","lcd","com aro",85.0,"regra"]],"poco|poco m4 pro 4g":[[null,"oled","com aro",145.0,"regra"],[null,"oled","com aro",170.0,"regra"],[null,"lcd","com aro",85.0,"fora"]],"poco|poco m6 4g":[[null,"lcd",null,75.0,"regra"]],"poco|poco m6 5g":[[null,"lcd",null,70.0,"regra"]],"poco|poco m6 pro 5g":[[null,"lcd",null,90.0,"regra"]],"poco|poco m6 pro 4g":[["Diamonds","oled",null,190.0,"regra"],[null,"oled","com aro",270.0,"regra"]],"poco|poco m7":[[null,"oled","com aro",190.0,"regra"],[null,"oled",null,200.0,"regra"],[null,"oled","com aro",350.0,"regra"],[null,"oled","com aro",500.0,"regra"],[null,"lcd",null,100.0,"fora"],["Vibe","lcd","com aro",130.0,"fora"]],"poco|poco m7 plus 5g":[["Vivid","lcd",null,120.0,"regra"]],"poco|poco m7pro 5g":[[null,"oled",null,170.0,"regra"],[null,"oled","com aro",240.0,"regra"]],"poco|poco x3":[[null,"lcd",null,60.0,"regra"],["Titan","lcd",null,65.0,"regra"],[null,"lcd","com aro",100.0,"regra"],["Titan","lcd","com aro",110.0,"regra"]],"poco|poco x3 pro":[[null,"lcd",null,60.0,"regra"],["Titan","lcd",null,65.0,"regra"],["Baba","lcd","com aro",120.0,"regra"]],"poco|poco x3gt":[[null,"lcd",null,65.0,"regra"],["Titan","lcd",null,70.0,"regra"],[null,"lcd","com aro",90.0,"regra"],["Titan","lcd","com aro",120.0,"regra"]],"poco|poco x4":[[null,"lcd",null,70.0,"regra"],["Baba","lcd",null,75.0,"regra"]],"poco|poco x4 gt":[["ZL","lcd",null,65.0,"regra"],["Diamonds","lcd","com aro",140.0,"regra"]],"poco|poco x4 pro 5g":[[null,null,null,90.0,"indefinido"]],"poco|poco x4 pro 4g":[[null,"oled","com aro",150.0,"regra"],[null,"oled","com aro",190.0,"regra"],["ZL","lcd","com aro",85.0,"fora"]],"poco|poco x5 5g":[[null,null,null,55.0,"indefinido"],[null,null,"com aro",80.0,"indefinido"]],"poco|poco x5 pro 5g":[["Diamonds","oled","com aro",180.0,"regra"],[null,"oled","com aro",210.0,"regra"],[null,"lcd",null,70.0,"fora"],[null,"lcd","com aro",80.0,"fora"],["ZL","lcd","com aro",100.0,"fora"]],"poco|poco x6":[[null,"oled",null,190.0,"regra"],[null,"oled","com aro",220.0,"regra"]],"poco|poco x6 pro":[["Nac/ZL/Diamonds","oled",null,200.0,"regra"],["ZL","oled","com aro",230.0,"regra"],["Titan","oled","com aro",240.0,"regra"],[null,"lcd",null,70.0,"fora"],[null,"lcd","com aro",120.0,"fora"]],"poco|poco x7":[["Diamonds/ZL","oled",null,210.0,"regra"],[null,"oled",null,210.0,"regra"],["Vibe","oled","com aro",260.0,"regra"],[null,"lcd",null,80.0,"fora"],[null,"lcd",null,100.0,"fora"]],"poco|poco x7 pro":[["ZL","oled",null,170.0,"regra"],["Diamonds/ZL/Vibe","oled","com aro",230.0,"regra"]],"poco|poco x8pro max":[["Diamonds","oled",null,300.0,"regra"],[null,"lcd",null,100.0,"fora"]],"realme|realme 6i":[[null,"lcd",null,65.0,"regra"]],"realme|realme 6 6s":[[null,"lcd",null,70.0,"regra"]],"realme|realme 6pro":[[null,"lcd",null,90.0,"regra"]],"realme|realme 7":[[null,"lcd",null,90.0,"regra"]],"realme|realme 7i":[[null,"lcd",null,70.0,"regra"],["Vibe","lcd","com aro",85.0,"regra"]],"realme|realme 8 4g":[["Diamond","oled","com aro",240.0,"regra"]],"realme|realme 8 5g":[[null,"lcd",null,70.0,"regra"]],"realme|realme 9":[[null,"lcd",null,80.0,"regra"]],"realme|realme 9pro":[[null,"lcd",null,85.0,"regra"]],"realme|realme 9pro plus":[[null,"lcd",null,85.0,"regra"]],"realme|realme 10pro":[[null,"lcd",null,90.0,"regra"]],"realme|realme 10pro plus":[["ZL",null,null,200.0,"indefinido"]],"realme|realme 11x":[[null,"lcd",null,65.0,"regra"]],"realme|realme 11pro plus":[["ZL",null,null,200.0,"indefinido"]],"realme|realme 12pro plus":[[null,"oled",null,220.0,"regra"]],"realme|realme 13 5g":[[null,"lcd",null,70.0,"regra"]],"realme|realme 14t":[[null,"lcd",null,90.0,"regra"]],"realme|realme narzo50":[[null,"lcd",null,80.0,"regra"]],"realme|realme c3":[[null,"lcd",null,55.0,"regra"],["ZL/Inox","lcd",null,60.0,"regra"],["vibe","lcd","com aro",80.0,"regra"]],"realme|realme c11 2020":[[null,"lcd",null,60.0,"regra"],["VIBE","lcd","com aro",80.0,"regra"]],"realme|realme c11 21":[["Diamonds","lcd","com aro",90.0,"regra"]],"realme|realme c15":[[null,"lcd",null,60.0,"regra"]],"realme|realme c17":[[null,"lcd",null,75.0,"regra"]],"realme|realme c21y":[[null,"lcd",null,55.0,"regra"],["Inoox","lcd",null,60.0,"regra"],["VIBE","lcd","com aro",85.0,"regra"]],"realme|realme c25":[[null,"lcd",null,75.0,"regra"]],"realme|realme c30s":[["Diamonds","lcd",null,70.0,"regra"],["VIBE","lcd","com aro",100.0,"regra"]],"realme|realme c31":[[null,"lcd",null,70.0,"regra"],[null,"lcd","com aro",120.0,"regra"]],"realme|realme c35":[[null,"lcd",null,55.0,"regra"],["Diamond","lcd",null,60.0,"regra"],[null,"lcd","com aro",75.0,"regra"]],"realme|realme c51":[[null,"lcd",null,45.0,"regra"],["ZL","lcd",null,60.0,"regra"],["Inox","lcd",null,65.0,"regra"],[null,"lcd","com aro",65.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["Titan","lcd","com aro",75.0,"regra"],["ZL","lcd","com aro",80.0,"regra"],["Diamonds/Titan","lcd","com aro",80.0,"regra"],["Vibe/Tyrus","lcd","com aro",80.0,"regra"]],"realme|realme c53":[[null,"lcd",null,45.0,"regra"],["ZL","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Inox","lcd",null,65.0,"regra"],["Diamonds","lcd","com aro",80.0,"regra"]],"realme|realme note 60":[[null,"lcd","com aro",75.0,"regra"],["Titan/ZL","lcd","com aro",80.0,"regra"]],"realme|realme note 70":[[null,"lcd",null,60.0,"regra"],["ZL/Titan","lcd",null,70.0,"regra"],[null,"lcd","com aro",85.0,"regra"],["ZL","lcd","com aro",90.0,"regra"]],"realme|realme c55":[[null,"lcd",null,50.0,"regra"],["Titan/ZL","lcd",null,60.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["Titan","lcd","com aro",75.0,"regra"]],"realme|realme c61":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],["Inox","lcd",null,65.0,"regra"],["ZL /Titan","lcd","com aro",80.0,"regra"]],"realme|realme c63":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],["Inox","lcd",null,65.0,"regra"],[null,"lcd","com aro",65.0,"regra"],["Titan/Diamonds","lcd","com aro",75.0,"regra"]],"realme|realme c65":[["Diamond/ZL","lcd",null,60.0,"regra"],["Diamonds","lcd","com aro",80.0,"regra"]],"realme|realme c67":[["Diamonds","lcd",null,60.0,"regra"],["Diamonds","lcd","com aro",100.0,"regra"]],"realme|realme c71":[[null,"lcd",null,65.0,"regra"],["ZL","lcd",null,70.0,"regra"],[null,"lcd","com aro",100.0,"regra"]],"realme|realme c75x":[["Diamonds","lcd",null,60.0,"regra"],["Tyrus","lcd","com aro",120.0,"regra"]],"realme|realme c75":[["Diamonds","lcd",null,60.0,"regra"],[null,"lcd","com aro",80.0,"regra"],["Vibe","lcd","com aro",90.0,"regra"]],"realme|realme c85pro":[["ZL","oled",null,400.0,"regra"],[null,"lcd",null,100.0,"fora"]],"oppo|a5":[[null,"lcd",null,90.0,"regra"]],"oppo|a15":[[null,"lcd",null,85.0,"regra"]],"oppo|a16":[[null,"lcd",null,90.0,"regra"]],"oppo|a17":[[null,"lcd",null,90.0,"regra"]],"oppo|a38":[[null,"lcd",null,90.0,"regra"]],"oppo|a40":[[null,"lcd",null,100.0,"regra"]],"oppo|a54 5g":[[null,"lcd",null,90.0,"regra"]],"oppo|a60":[[null,"lcd",null,90.0,"regra"]],"oppo|a74 5g":[[null,"lcd",null,90.0,"regra"]],"oppo|a58":[[null,"lcd",null,75.0,"regra"]],"oppo|a96":[[null,"lcd",null,80.0,"regra"]],"lg|k4 2017":[[null,"lcd",null,75.0,"regra"]],"lg|k500":[[null,"lcd",null,100.0,"regra"]],"lg|k8":[[null,"lcd","com aro",75.0,"regra"]],"lg|k8 2017":[[null,"lcd",null,65.0,"regra"]],"lg|k8plus":[[null,"lcd",null,60.0,"regra"],["Inox","lcd","com aro",70.0,"regra"]],"lg|k9":[[null,"lcd","com aro",50.0,"regra"]],"lg|k10 com tv":[[null,"lcd",null,55.0,"regra"]],"lg|k10 sem tv":[[null,"lcd",null,80.0,"regra"]],"lg|k10 power":[[null,"lcd",null,70.0,"regra"]],"lg|k10 2017":[[null,"lcd",null,55.0,"regra"]],"lg|k10 pro":[[null,"lcd",null,80.0,"regra"]],"lg|k11 plus":[[null,"lcd","com aro",60.0,"regra"]],"lg|k12 plus":[[null,"lcd",null,55.0,"regra"],[null,"lcd","com aro",65.0,"regra"]],"lg|k12 max":[[null,"lcd",null,50.0,"regra"],["ZL","lcd",null,55.0,"regra"],[null,"lcd","com aro",95.0,"regra"]],"lg|k12 prime":[[null,"lcd",null,50.0,"regra"],["Inox/ZL","lcd",null,60.0,"regra"],[null,"lcd","com aro",95.0,"regra"],[null,"lcd","com aro",100.0,"regra"]],"lg|k40s":[[null,"lcd",null,50.0,"regra"],["Inox","lcd",null,60.0,"regra"],["Titan","lcd","com aro",85.0,"regra"]],"lg|k41s":[[null,"lcd",null,50.0,"regra"],[null,"lcd","com aro",65.0,"regra"],["Diamonds","lcd","com aro",80.0,"regra"]],"lg|k50s":[[null,"lcd",null,55.0,"regra"],[null,"lcd","com aro",85.0,"regra"],["Vivid","lcd","com aro",90.0,"regra"],["Diamond","lcd","com aro",110.0,"regra"]],"lg|k51":[[null,"lcd",null,55.0,"regra"],[null,"lcd","com aro",80.0,"regra"]],"lg|k51s":[[null,"lcd",null,55.0,"regra"],["ZL","lcd",null,60.0,"regra"],["ZL","lcd","com aro",70.0,"regra"],["vibe","lcd","com aro",95.0,"regra"]],"lg|k61":[[null,"lcd",null,55.0,"regra"],[null,"lcd","com aro",65.0,"regra"],["Inox","lcd",null,70.0,"regra"],["Titan","lcd","com aro",80.0,"regra"]],"lg|k62":[[null,"lcd",null,50.0,"regra"],["ZL","lcd",null,60.0,"regra"],["Inox","lcd",null,70.0,"regra"],[null,"lcd","com aro",75.0,"regra"]],"lg|k71":[[null,"lcd",null,120.0,"regra"]],"asus|zen live g500tg":[[null,"lcd",null,100.0,"regra"]],"asus|zb452kl":[[null,"lcd",null,100.0,"regra"]],"asus|zenfone 5":[[null,"lcd",null,100.0,"regra"]],"asus|zb501kl":[[null,"lcd",null,80.0,"regra"]],"asus|za550kl":[[null,"lcd",null,85.0,"regra"],["diamante","lcd","com aro",95.0,"regra"]],"asus|ze550kl":[[null,"lcd",null,110.0,"regra"]],"asus|zb551kl":[[null,"lcd",null,120.0,"regra"]],"asus|ze551ml":[[null,"lcd",null,120.0,"regra"]],"asus|ze552kl":[[null,"lcd",null,125.0,"regra"]],"asus|zb553kl":[[null,"lcd",null,90.0,"regra"]],"asus|zc553kl":[[null,"lcd",null,80.0,"regra"]],"asus|zd553kl":[[null,"lcd",null,85.0,"regra"]],"asus|ze553kl":[[null,null,null,190.0,"indefinido"]],"asus|zc554kl":[[null,"lcd",null,90.0,"regra"]],"asus|zb555kl":[[null,"lcd",null,80.0,"regra"],[null,"lcd","com aro",120.0,"regra"]],"asus|zb601kl":[[null,"lcd",null,70.0,"regra"],[null,"lcd","com aro",80.0,"regra"]],"asus|ze520kl":[[null,"lcd",null,90.0,"regra"]],"asus|ze601kl":[[null,"lcd",null,100.0,"regra"]],"asus|ze620kl":[[null,"lcd",null,90.0,"regra"]],"asus|zb631kl":[[null,"lcd",null,80.0,"regra"],[null,"lcd","com aro",120.0,"regra"]],"asus|zb634 kl":[[null,"lcd",null,70.0,"regra"],[null,"lcd","com aro",80.0,"regra"]],"nokia|nokia 1 4":[[null,"lcd",null,60.0,"regra"]],"nokia|nokia 2 1":[[null,"lcd",null,70.0,"regra"]],"nokia|nokia 2 2":[[null,"lcd",null,60.0,"regra"]],"nokia|nokia 2 3":[[null,"lcd",null,70.0,"regra"]],"nokia|nokia 2 4":[[null,"lcd",null,65.0,"regra"],[null,"lcd","com aro",100.0,"regra"]],"nokia|nokia 5 1":[[null,"lcd",null,75.0,"regra"]],"nokia|nokia 5 3":[[null,"lcd",null,60.0,"regra"],[null,"lcd","com aro",90.0,"regra"]],"nokia|nokia 5 4":[[null,"lcd",null,65.0,"regra"],[null,"lcd","com aro",100.0,"regra"]],"nokia|nokia 6 1":[[null,"lcd",null,80.0,"regra"]],"nokia|nokia c01 plus":[[null,"lcd",null,60.0,"regra"]],"nokia|nokia c2 1 geracao":[[null,"lcd",null,50.0,"regra"]],"nokia|nokia c3":[[null,"lcd",null,70.0,"regra"]],"nokia|nokia c12":[[null,"lcd",null,100.0,"regra"]],"nokia|nokia c21plus":[[null,"lcd",null,70.0,"regra"]],"nokia|nokia c30":[["ZL","lcd",null,65.0,"regra"]],"nokia|nokia g50":[[null,"lcd",null,70.0,"regra"]],"nokia|nokia x10":[[null,"lcd",null,70.0,"regra"]],"infinix|smart5":[[null,"lcd","com aro",100.0,"regra"]],"infinix|smart6 x6512":[[null,"lcd",null,50.0,"regra"]],"infinix|x6511":[[null,"lcd",null,60.0,"regra"],["Diamond","lcd",null,70.0,"regra"]],"infinix|smart6":[[null,"lcd","com aro",100.0,"regra"]],"infinix|smart6 plus":[[null,"lcd",null,75.0,"regra"]],"infinix|smart7":[[null,"lcd",null,55.0,"regra"],["Diamonds","lcd",null,70.0,"regra"],[null,"lcd","com aro",90.0,"regra"]],"infinix|smart9":[[null,"lcd",null,55.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],["Inox","lcd",null,70.0,"regra"],[null,"lcd","com aro",90.0,"regra"],["ZL","lcd","com aro",100.0,"regra"]],"infinix|smart 10":[[null,"lcd",null,65.0,"regra"],["Diamonds","lcd","com aro",90.0,"regra"]],"infinix|smart 20":[[null,"lcd",null,70.0,"regra"],["ZL","lcd",null,80.0,"regra"]],"infinix|hot9 play":[[null,"lcd",null,90.0,"regra"]],"infinix|hot10":[[null,"lcd",null,80.0,"regra"]],"infinix|hot11":[[null,"lcd",null,60.0,"regra"],["Vivid","lcd","com aro",90.0,"regra"]],"infinix|hot10 play":[[null,"lcd",null,80.0,"regra"],["ZL","lcd",null,85.0,"regra"]],"infinix|hot11 play":[[null,"lcd",null,80.0,"regra"]],"infinix|hot10s":[[null,"lcd",null,60.0,"regra"],["Vivid","lcd",null,80.0,"regra"]],"infinix|hot10t":[[null,"lcd",null,90.0,"regra"]],"infinix|hot10lite":[[null,null,null,null,"indefinido"]],"infinix|hot 11s":[[null,"lcd",null,60.0,"regra"],["vivid","lcd",null,75.0,"regra"]],"infinix|hot 12":[[null,"lcd",null,90.0,"regra"]],"infinix|hot 12i":[[null,"lcd",null,90.0,"regra"]],"infinix|hot 12 play x6816":[[null,"lcd",null,80.0,"regra"],[null,"lcd","com aro",120.0,"regra"]],"infinix|hot 12play":[[null,"lcd",null,80.0,"regra"],[null,"lcd","com aro",120.0,"regra"]],"infinix|hot 20play":[[null,"lcd",null,75.0,"regra"]],"infinix|hot 20i":[["Titan","lcd",null,70.0,"regra"]],"infinix|hot 20":[[null,"lcd",null,85.0,"regra"]],"infinix|hot 20 5g":[[null,"lcd",null,90.0,"regra"]],"infinix|hot 20s":[[null,"lcd",null,90.0,"regra"]],"infinix|hot 30":[[null,"lcd",null,60.0,"regra"],["Diamonds","lcd",null,70.0,"regra"]],"infinix|hot30i":[[null,"lcd",null,55.0,"regra"],["ZL","lcd",null,60.0,"regra"],["ZL","lcd","com aro",80.0,"regra"]],"infinix|hot30 play":[[null,"lcd",null,70.0,"regra"]],"infinix|hot 40":[[null,"lcd",null,80.0,"regra"]],"infinix|hot 40i":[[null,"lcd",null,70.0,"regra"],[null,"lcd","com aro",80.0,"regra"]],"infinix|hot 40pro":[[null,"lcd",null,70.0,"regra"]],"infinix|hot 50pro":[[null,"oled",null,220.0,"regra"],[null,"lcd",null,80.0,"fora"]],"infinix|hot50 4g":[[null,"lcd",null,85.0,"regra"]],"infinix|hot50i":[[null,"lcd",null,60.0,"regra"],[null,"lcd","com aro",80.0,"regra"],["vibe/Asugar","lcd","com aro",90.0,"regra"]],"infinix|hot 60i":[[null,"lcd",null,65.0,"regra"],[null,"lcd","com aro",100.0,"regra"]],"infinix|hot 60pro plus":[[null,"lcd",null,100.0,"indefinido"]],"infinix|zero 5g":[[null,"lcd",null,80.0,"regra"]],"infinix|note 10pro":[[null,"lcd",null,75.0,"regra"]],"infinix|note 11pro":[[null,"lcd",null,60.0,"regra"]],"infinix|note 12 pro":[[null,"oled",null,185.0,"regra"],[null,"oled","com aro",220.0,"regra"],[null,"lcd",null,70.0,"fora"]],"infinix|note 30 5g":[[null,"lcd",null,75.0,"regra"],["Titan","lcd",null,90.0,"regra"]],"infinix|note 40 5g":[[null,"lcd",null,90.0,"regra"]],"infinix|note 40pro":[[null,"lcd",null,90.0,"indefinido"]],"infinix|infinix 10":[[null,"lcd",null,90.0,"regra"]],"tecno|spark go 01s":[[null,"lcd",null,60.0,"regra"]],"tecno|spark 6 ke7":[[null,"lcd",null,85.0,"regra"]],"tecno|spark 6go x657":[[null,"lcd",null,75.0,"regra"],[null,"lcd","com aro",null,"regra"]],"tecno|spark 6go":[[null,null,null,75.0,"indefinido"],[null,null,"com aro",null,"indefinido"]],"tecno|spark 7p kf7j":[[null,"lcd",null,90.0,"regra"]],"tecno|spark 8c":[[null,"lcd",null,65.0,"regra"]],"tecno|spark9pro":[[null,"lcd",null,80.0,"regra"]],"tecno|spark 10 pro":[[null,"lcd",null,75.0,"regra"]],"tecno|spark 10":[["Diamonds","lcd",null,85.0,"regra"]],"tecno|spark 10 5g":[[null,"lcd",null,80.0,"regra"]],"tecno|spark 10c":[[null,"lcd",null,80.0,"regra"]],"tecno|spark 20c":[[null,"lcd",null,80.0,"regra"]],"tecno|spark 20pro":[[null,"lcd",null,80.0,"regra"]],"tecno|spark 30pro":[[null,"oled",null,220.0,"regra"]],"tecno|spark go 2024":[[null,"lcd",null,60.0,"regra"]],"tecno|spark go 2023":[[null,"lcd",null,60.0,"regra"]],"tecno|spark go 2022":[[null,"lcd",null,60.0,"regra"]],"tecno|pop 5pro":[[null,"lcd",null,80.0,"regra"]],"tecno|pop 7 bf6":[[null,"lcd",null,75.0,"regra"]],"tecno|pop 7pro bf7":[[null,"lcd",null,75.0,"regra"]],"tecno|p38pro":[[null,"lcd",null,90.0,"regra"]],"tecno|pova neo":[[null,"lcd",null,85.0,"regra"]],"tecno|pova 2neo":[[null,"lcd",null,85.0,"regra"]],"tecno|pova 3":[[null,"lcd",null,90.0,"regra"]],"tecno|pova 5pro":[[null,"lcd",null,80.0,"regra"]],"tecno|pova 6 neo":[[null,"lcd",null,80.0,"regra"]],"tecno|camon 12pro":[[null,"lcd",null,80.0,"regra"]],"tecno|camon 17p":[[null,"lcd",null,80.0,"regra"]],"tecno|camon 18p":[[null,"lcd",null,90.0,"regra"]],"tecno|camon 19neo":[[null,"lcd",null,90.0,"regra"]],"tecno|camon 20":[[null,"lcd",null,90.0,"regra"]],"tecno|camon 30":[[null,"oled",null,250.0,"regra"],[null,"lcd",null,90.0,"fora"]],"tecno|camon 30s":[[null,"oled",null,280.0,"regra"]],"itel|s23":[[null,"lcd",null,65.0,"regra"]],"itel|s24":[[null,"lcd",null,65.0,"regra"]],"itel|s25":[[null,"oled",null,220.0,"regra"]],"itel|a50":[[null,"lcd",null,70.0,"regra"]],"itel|a60":[[null,"lcd",null,90.0,"regra"]],"itel|a70":[[null,"lcd",null,70.0,"regra"]],"itel|a80":[[null,"lcd",null,80.0,"regra"],[null,"lcd",null,90.0,"regra"]],"itel|a90":[[null,"lcd",null,70.0,"regra"]],"itel|p55":[[null,"lcd",null,90.0,"regra"]],"huawei|y5 2019":[[null,"lcd",null,90.0,"regra"]],"huawei|y6 2019":[[null,"lcd",null,80.0,"regra"]],"huawei|y6 prime 2020":[[null,"lcd",null,95.0,"regra"]],"huawei|y9 2019":[[null,"lcd",null,85.0,"regra"]],"huawei|mate 7":[[null,"lcd",null,90.0,"regra"]],"huawei|mate 8":[[null,"lcd",null,90.0,"regra"]],"huawei|mate 10":[[null,"lcd",null,90.0,"regra"]],"huawei|mate 10 lite":[[null,"lcd",null,90.0,"regra"]],"huawei|mate 10pro":[[null,"lcd",null,90.0,"regra"]],"huawei|mate 20":[[null,"lcd",null,120.0,"regra"]],"huawei|mate 20x":[[null,"lcd",null,150.0,"regra"]],"huawei|mate 20lite":[[null,"lcd",null,90.0,"regra"]],"huawei|p10":[[null,"lcd",null,90.0,"regra"]],"huawei|p10 plus":[[null,"lcd",null,80.0,"regra"]],"huawei|p10 lite":[[null,"lcd",null,90.0,"regra"]],"huawei|p10 selfie":[[null,"lcd",null,90.0,"regra"]],"huawei|p20":[[null,"lcd",null,130.0,"regra"]],"huawei|p20 lite":[[null,"lcd",null,80.0,"regra"]],"huawei|p30 lite":[[null,"lcd",null,90.0,"regra"]],"huawei|p30":[[null,"lcd",null,90.0,"regra"]],"huawei|p40 lite 5g":[[null,"lcd",null,90.0,"regra"]],"huawei|nova plus":[[null,"lcd",null,90.0,"regra"]],"huawei|smart 2019":[[null,"lcd",null,90.0,"regra"]],"honor|x6a":[[null,"lcd",null,85.0,"regra"]],"honor|x6b":[[null,"lcd",null,90.0,"regra"]],"honor|x6c":[[null,"lcd",null,95.0,"regra"]],"honor|x7a":[[null,"lcd",null,90.0,"regra"]],"honor|x7b":[[null,"lcd",null,85.0,"regra"]],"honor|x7c":[[null,"lcd",null,90.0,"regra"]],"honor|x7d":[[null,"lcd",null,100.0,"regra"]],"honor|x8":[[null,"lcd",null,75.0,"regra"]],"honor|x8b":[[null,"lcd",null,140.0,"regra"]],"honor|x8c":[[null,"lcd",null,140.0,"regra"]],"honor|magic 7lite":[[null,"oled",null,280.0,"regra"]],"tcl|10se":[[null,"lcd",null,90.0,"regra"]],"tcl|20se":[[null,"lcd",null,100.0,"regra"]],"tcl|40se":[[null,"lcd",null,100.0,"regra"]],"tcl|40 nxt paper":[[null,"lcd",null,90.0,"regra"]],"tcl|50 nxt paper":[[null,"lcd",null,150.0,"regra"]],"tcl|501":[[null,"lcd",null,90.0,"regra"]],"alcatel|1v plus":[[null,"lcd",null,90.0,"regra"]],"multilaser|g max 2":[[null,"lcd",null,130.0,"regra"]],"blackview|a70":[[null,"lcd",null,130.0,"regra"]],"zte|a55":[[null,"lcd",null,85.0,"regra"]],"zte|a73 blade 4g":[[null,"lcd",null,85.0,"regra"]],"zte|a75 5g":[[null,"lcd",null,90.0,"regra"]],"zte|smart 2050":[[null,"lcd",null,85.0,"regra"]],"zte|v50":[[null,"lcd",null,90.0,"regra"]],"zte|nubia focus 4g":[[null,"lcd",null,100.0,"regra"]],"zte|nubia focus 5g":[[null,"lcd",null,100.0,"regra"]],"samsung|galaxy a54 5g":[["Diamonds/Vibe","oled","com aro",210.0,"regra"],[null,"lcd","com aro",85.0,"fora"],["Tled Inox","lcd","com aro",120.0,"fora"]],"samsung|galaxy a55 5g":[["ZL/Vibe/Diamonds","oled","com aro",210.0,"regra"],[null,"lcd","com aro",100.0,"fora"],["Tled Inox/Vibe","lcd","com aro",120.0,"fora"]],"samsung|galaxy m23 5g m33 5g":[[null,null,null,50.0,"indefinido"],["Diamonds",null,null,60.0,"indefinido"],["Tyrus",null,"com aro",85.0,"indefinido"],["Diamonds",null,"com aro",100.0,"indefinido"]],"samsung|galaxy m54 5g":[["Titan","oled","com aro",200.0,"regra"],["ZL","oled","com aro",220.0,"regra"],[null,"lcd","com aro",80.0,"fora"],["ZL","lcd","com aro",100.0,"fora"]],"samsung|galaxy a35 5g":[["Vibe/ZL","oled","com aro",240.0,"regra"],["Tled Diamonds","lcd","com aro",100.0,"fora"],["Inox","lcd","com aro",120.0,"fora"]],"samsung|galaxy m14 5g":[[null,null,null,60.0,"indefinido"],["ZL",null,null,65.0,"indefinido"],[null,null,"com aro",75.0,"indefinido"]],"samsung|galaxy m34 5g":[["ZL","oled","com aro",220.0,"regra"],[null,"lcd","com aro",75.0,"fora"],["Tled ZL","lcd","com aro",110.0,"fora"]],"samsung|galaxy a53 5g":[["Nacional","oled","com aro",250.0,"regra"],[null,"lcd","com aro",80.0,"fora"],["Diamond","lcd","com aro",100.0,"fora"],["Inox","lcd","com aro",120.0,"fora"]],"samsung|galaxy m53 5g":[["Titan","oled","com aro",190.0,"regra"],[null,"lcd","com aro",75.0,"fora"],["Tled Diamonds","lcd","com aro",110.0,"fora"]],"xiaomi|redmi note 12 12s 12 4g 5g":[[null,"oled","com aro",140.0,"regra"],["Diamonds","oled","com aro",150.0,"regra"],["ZL/Diamonds","oled","com aro",170.0,"regra"],[null,"oled","com aro",180.0,"regra"],["Diamonds/Titan","oled",null,190.0,"regra"],[null,"oled","com aro",190.0,"regra"],[null,"oled","com aro",200.0,"regra"],["Tyrus ZL","oled","com aro",210.0,"regra"],[null,"lcd",null,50.0,"fora"],[null,"lcd",null,60.0,"fora"],[null,"lcd","com aro",60.0,"fora"],[null,"lcd","com aro",80.0,"fora"],["Diamonds","lcd","com aro",85.0,"fora"],["Titan/ZL","lcd","com aro",90.0,"fora"],["ZL","lcd",null,110.0,"fora"],[null,"lcd","com aro",120.0,"fora"]],"xiaomi|redmi note 13 13 4g 5g pro pro+":[[null,"oled","com aro",130.0,"regra"],["Titan C/Bio","oled","com aro",140.0,"regra"],["Diamonds/Titan","oled",null,190.0,"regra"],[null,"oled","com aro",190.0,"regra"],["ZL/Diamonds","oled","com aro",200.0,"regra"],[null,"oled","com aro",200.0,"regra"],["Diamonds","oled","com aro",260.0,"regra"],[null,"lcd",null,60.0,"fora"],[null,"lcd",null,70.0,"fora"],["Titan","lcd",null,70.0,"fora"],[null,"lcd","com aro",80.0,"fora"],["Diamonds","lcd","com aro",90.0,"fora"],["ZL","lcd","com aro",110.0,"fora"],["ZL","lcd",null,110.0,"fora"],[null,"lcd","com aro",120.0,"fora"]],"xiaomi|redmi c65":[[null,null,null,70.0,"indefinido"]],"poco|poco x8 pro x8 pro max":[["Diamonds","oled",null,300.0,"regra"],[null,"lcd",null,100.0,"fora"]],"poco|poco m5":[[null,"lcd",null,50.0,"regra"],["Titan","lcd",null,60.0,"regra"],[null,"lcd","com aro",75.0,"regra"],["Vivid","lcd","com aro",85.0,"regra"]],"xiaomi|redmi note 11s":[[null,"oled","com aro",140.0,"regra"],["Diamonds","oled","com aro",150.0,"regra"],[null,"oled","com aro",150.0,"regra"],["ZL/Diamonds","oled","com aro",170.0,"regra"],[null,"lcd","com aro",60.0,"fora"],["ZL/Diamonds/Vibe","lcd","com aro",80.0,"fora"]],"samsung|galaxy a17 4g":[["Ori","oled","com aro",220.0,"regra"],[null,"lcd",null,55.0,"fora"],[null,"lcd","com aro",70.0,"fora"],["Tled Titan/ZL","lcd","com aro",85.0,"fora"]],"samsung|galaxy a17 5g":[["Ori","oled","com aro",220.0,"regra"],[null,"lcd",null,55.0,"fora"],[null,"lcd","com aro",70.0,"fora"],["Tled Titan/ZL","lcd","com aro",85.0,"fora"]],"samsung|galaxy a30":[["Titan/ZL","oled","com aro",80.0,"regra"],["Inox","oled","com aro",85.0,"regra"],[null,"oled","com aro",100.0,"regra"],[null,"oled","com aro",110.0,"regra"],[null,"lcd","sem aro",40.0,"fora"],[null,"lcd","com aro",55.0,"fora"]],"samsung|galaxy a52s":[["Diamonds","oled","com aro",180.0,"regra"],[null,"lcd",null,80.0,"fora"]],"samsung|galaxy m21s":[[null,"lcd",null,55.0,"indefinido"],[null,null,"com aro",60.0,"indefinido"],["Diamonds",null,"com aro",90.0,"indefinido"]],"samsung|galaxy j7neo":[[null,"lcd",null,50.0,"indefinido"]],"motorola|moto g7":[[null,"lcd",null,60.0,"regra"]],"motorola|moto g7plus":[[null,"lcd",null,60.0,"regra"]],"motorola|moto g9 play":[[null,"lcd",null,45.0,"regra"],[null,"lcd","com aro",50.0,"regra"],["ZL/Diamonds","lcd",null,55.0,"regra"],["ZL","lcd","com aro",70.0,"regra"],["Diamonds","lcd","com aro",75.0,"regra"]],"motorola|moto g10":[[null,"lcd",null,45.0,"regra"],[null,"lcd","com aro",55.0,"regra"],["Titan/ZL","lcd",null,60.0,"regra"],["Inox","lcd",null,70.0,"regra"],["Titan/Vibe","lcd","com aro",75.0,"regra"]],"motorola|moto g20":[[null,"lcd",null,45.0,"regra"],[null,"lcd","com aro",55.0,"regra"],["Titan/ZL","lcd",null,60.0,"regra"],["Inox","lcd",null,70.0,"regra"],["Titan/Vibe","lcd","com aro",75.0,"regra"]],"motorola|moto g30":[[null,"lcd",null,45.0,"regra"],[null,"lcd","com aro",55.0,"regra"],["Titan/ZL","lcd",null,60.0,"regra"],["Inox","lcd",null,70.0,"regra"],["Titan/Vibe","lcd","com aro",75.0,"regra"]],"motorola|moto g13":[[null,"lcd",null,50.0,"regra"],["Diamonds/Inoox","lcd",null,60.0,"regra"],["ZL","lcd","com aro",70.0,"regra"],["Titan","lcd","com aro",75.0,"regra"]],"motorola|moto g23":[[null,"lcd",null,50.0,"regra"],["Diamonds/Inoox","lcd",null,60.0,"regra"],["ZL","lcd","com aro",70.0,"regra"],["Titan","lcd","com aro",75.0,"regra"]],"motorola|moto g04":[[null,"lcd",null,50.0,"regra"],["Vibe/ZL","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Titan","lcd","com aro",75.0,"regra"]],"motorola|moto g04s":[[null,"lcd",null,50.0,"regra"],["Vibe/ZL","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Titan","lcd","com aro",75.0,"regra"]],"motorola|moto g24":[[null,"lcd",null,50.0,"regra"],["Vibe/ZL","lcd",null,60.0,"regra"],[null,"lcd","com aro",65.0,"regra"],["Titan","lcd","com aro",75.0,"regra"],["Diamonds","lcd","com aro",80.0,"regra"]],"motorola|moto g05":[[null,"lcd",null,50.0,"regra"],["Diamonds/ZL/Vibe","lcd",null,60.0,"regra"],[null,"lcd","com aro",65.0,"regra"],["ZL/Asugar","lcd","com aro",80.0,"regra"]],"motorola|moto g15":[[null,"lcd",null,50.0,"regra"],["Diamonds/ZL/Vibe","lcd",null,60.0,"regra"],[null,"lcd","com aro",65.0,"regra"],["ZL/Asugar","lcd","com aro",80.0,"regra"]],"motorola|moto g24power":[[null,"lcd","com aro",65.0,"regra"],["Titan","lcd","com aro",75.0,"regra"],["Diamonds","lcd","com aro",80.0,"regra"]],"motorola|moto g67":[["Asugar","oled",null,250.0,"regra"]],"motorola|moto g77":[["Asugar","oled",null,250.0,"regra"]],"motorola|moto g87":[["Asugar","oled",null,250.0,"regra"]],"motorola|moto e40":[[null,"lcd",null,50.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Diamonds","lcd",null,65.0,"regra"],["Titan","lcd","com aro",80.0,"regra"]],"motorola|moto e30":[[null,"lcd",null,50.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Diamonds","lcd",null,65.0,"regra"],["Titan","lcd","com aro",80.0,"regra"]],"motorola|edge50":[["Diamonds/ZL","oled",null,210.0,"regra"],["Nacional","oled",null,230.0,"regra"]],"motorola|edge 60s":[["Diamonds/ZL","oled",null,220.0,"regra"],[null,"oled","com aro",300.0,"regra"]],"motorola|edge 60fusion":[["Diamonds/ZL","oled",null,220.0,"regra"],[null,"oled","com aro",300.0,"regra"]],"motorola|one vision":[[null,null,null,160.0,"indefinido"],["ZL",null,null,170.0,"indefinido"],[null,null,"com aro",200.0,"indefinido"]],"motorola|one action":[[null,"lcd",null,160.0,"regra"],["ZL","lcd",null,170.0,"regra"],[null,"lcd","com aro",200.0,"regra"]],"motorola|z4 play":[[null,"oled",null,130.0,"regra"]],"motorola|z4 zoom":[[null,"oled",null,130.0,"regra"]],"xiaomi|redmi s2":[[null,"lcd",null,75.0,"regra"]],"xiaomi|redmi y2":[[null,"lcd",null,75.0,"regra"]],"xiaomi|redmi a1":[[null,"lcd",null,50.0,"regra"],["ZL/Diamonds","lcd",null,60.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["Titan/ZL","lcd","com aro",75.0,"regra"]],"xiaomi|redmi a1 plus":[[null,"lcd",null,50.0,"regra"],["ZL/Diamonds","lcd",null,60.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["Titan/ZL","lcd","com aro",75.0,"regra"]],"xiaomi|redmi8":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Zl","lcd","com aro",80.0,"regra"]],"xiaomi|redmi 8a":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],[null,"lcd","com aro",60.0,"regra"],["Zl","lcd","com aro",80.0,"regra"]],"xiaomi|redmi 10prime":[[null,"lcd",null,55.0,"regra"],["Diamonds","lcd",null,65.0,"regra"]],"xiaomi|redmi 15":[[null,"lcd",null,70.0,"regra"],["ZL","lcd","com aro",110.0,"regra"]],"xiaomi|redmi note 5":[[null,"lcd",null,65.0,"regra"]],"xiaomi|redmi note 5pro":[[null,"lcd",null,65.0,"regra"]],"xiaomi|redmi note9s":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],["Inox","lcd",null,65.0,"regra"]],"xiaomi|redmi note 9pro":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],["Inox","lcd",null,65.0,"regra"]],"xiaomi|redmi note 10pro 4g":[[null,"lcd",null,60.0,"indefinido"],[null,"lcd","com aro",70.0,"indefinido"],["ZL","lcd","com aro",90.0,"indefinido"]],"xiaomi|redmi note 10 pro max":[[null,"lcd",null,60.0,"indefinido"],[null,"lcd","com aro",70.0,"indefinido"],["ZL","lcd","com aro",90.0,"indefinido"]],"poco|poco m4 pro 5g":[[null,"lcd","com aro",80.0,"regra"],["Titan","lcd","com aro",90.0,"regra"]],"poco|poco x5 pro 4g":[[null,"oled",null,190.0,"regra"],["Titan","oled","com aro",220.0,"regra"]],"xiaomi|redmi note 14pro 4g":[[null,"oled","com aro",190.0,"regra"],[null,"oled","com aro",350.0,"regra"],[null,"lcd",null,100.0,"fora"],["Vibe","lcd","com aro",130.0,"fora"]],"xiaomi|redmi note 14pro 5g":[[null,"oled",null,210.0,"regra"],[null,"lcd",null,100.0,"fora"]],"xiaomi|redmi note 14s":[[null,"oled",null,210.0,"regra"]],"xiaomi|mi a1":[[null,"lcd",null,70.0,"regra"]],"xiaomi|redmi 5x":[[null,"lcd",null,70.0,"regra"]],"xiaomi|mi a2":[[null,"lcd",null,75.0,"regra"]],"xiaomi|mi6":[[null,"lcd",null,75.0,"regra"]],"poco|poco f2":[[null,"lcd",null,75.0,"regra"]],"poco|poco x2":[[null,"lcd",null,75.0,"regra"]],"poco|poco f3":[[null,"oled","com aro",180.0,"regra"],["ZL","oled","com aro",190.0,"regra"],["ZL","oled","com aro",240.0,"regra"],[null,"lcd",null,65.0,"fora"],["ZL","lcd","com aro",120.0,"fora"]],"poco|poco f4":[[null,"oled","com aro",180.0,"regra"],["ZL","oled","com aro",190.0,"regra"],["ZL","oled","com aro",240.0,"regra"],[null,"lcd",null,65.0,"fora"],["ZL","lcd","com aro",120.0,"fora"]],"poco|poco m4":[[null,"lcd",null,50.0,"regra"],["Titan","lcd",null,60.0,"regra"],[null,"lcd","com aro",75.0,"regra"],["Vivid","lcd","com aro",85.0,"regra"]],"realme|realme 7pro":[[null,"oled",null,290.0,"regra"],[null,"lcd",null,80.0,"fora"]],"realme|realme 8pro":[[null,"oled",null,290.0,"regra"],[null,"lcd",null,80.0,"fora"]],"realme|realme 8i":[[null,"lcd",null,70.0,"regra"],["Vivid","lcd",null,75.0,"regra"]],"realme|realme 9i":[[null,"lcd",null,70.0,"regra"],["Vivid","lcd",null,75.0,"regra"]],"realme|realme 10 5g":[[null,"lcd",null,85.0,"regra"]],"realme|realme 9i 5g":[[null,"lcd",null,85.0,"regra"]],"realme|realme 12 5g":[[null,"lcd",null,70.0,"regra"]],"realme|realme 12x":[[null,"lcd",null,70.0,"regra"]],"realme|realme c11 2021":[[null,"lcd",null,50.0,"regra"],["ZL","lcd",null,55.0,"regra"]],"realme|realme c20":[[null,"lcd",null,50.0,"regra"],["ZL","lcd",null,55.0,"regra"]],"realme|realme c25y":[[null,"lcd",null,55.0,"regra"],["Inoox","lcd",null,60.0,"regra"]],"realme|realme c30":[[null,"lcd",null,50.0,"regra"],["ZL","lcd",null,60.0,"regra"],["ZL","lcd","com aro",90.0,"regra"]],"realme|realme c33":[[null,"lcd",null,50.0,"regra"],["ZL","lcd",null,60.0,"regra"],["ZL","lcd","com aro",90.0,"regra"]],"realme|realme note 50":[[null,"lcd",null,45.0,"regra"],["ZL","lcd",null,60.0,"regra"],["Inox","lcd",null,65.0,"regra"],[null,"lcd","com aro",70.0,"regra"],["Diamonds/Titan","lcd","com aro",80.0,"regra"],["Vibe/Tyrus","lcd","com aro",80.0,"regra"]],"realme|realme c85":[[null,"lcd",null,65.0,"regra"],["Diamonds/ZL","lcd",null,75.0,"regra"],[null,"lcd","com aro",85.0,"regra"]],"realme|realme a6pro":[[null,"lcd",null,65.0,"regra"],["Diamonds/ZL","lcd",null,75.0,"regra"],[null,"lcd","com aro",85.0,"regra"]],"oppo|a57":[[null,"lcd",null,90.0,"regra"]],"oppo|a77":[[null,"lcd",null,90.0,"regra"]],"oppo|reno 8t":[[null,null,null,170.0,"indefinido"]],"oppo|reno 9":[[null,null,null,170.0,"indefinido"]],"lg|k22":[[null,"lcd",null,50.0,"regra"],[null,"lcd","com aro",60.0,"regra"]],"lg|k22plus":[[null,"lcd",null,50.0,"regra"],[null,"lcd","com aro",60.0,"regra"]],"lg|k50":[[null,"lcd",null,50.0,"regra"],["Inox/ZL","lcd",null,60.0,"regra"],[null,"lcd","com aro",95.0,"regra"]],"lg|k52":[[null,"lcd",null,50.0,"regra"],["ZL","lcd",null,60.0,"regra"],[null,"lcd",null,65.0,"regra"],["Inox","lcd",null,70.0,"regra"],["Diamonds","lcd","com aro",90.0,"regra"]],"lg|k42":[[null,"lcd",null,65.0,"regra"],["Diamonds","lcd","com aro",90.0,"regra"]],"lg|q6":[[null,"lcd","com aro",90.0,"regra"]],"lg|q6+":[[null,"lcd","com aro",90.0,"regra"]],"nokia|nokia c10":[[null,"lcd",null,60.0,"regra"]],"nokia|nokia c20":[[null,"lcd",null,60.0,"regra"]],"nokia|nokia g11plus":[[null,"lcd",null,70.0,"regra"]],"nokia|nokia g21":[[null,"lcd",null,70.0,"regra"]],"infinix|smart8":[[null,"lcd",null,55.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],[null,"lcd","com aro",80.0,"regra"]],"infinix|smart 8pro":[[null,"lcd",null,55.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],[null,"lcd","com aro",80.0,"regra"]],"infinix|hot 8":[[null,"lcd",null,80.0,"regra"]],"infinix|hot 8lite":[[null,"lcd",null,80.0,"regra"]],"tecno|spark 8":[[null,"lcd",null,80.0,"regra"]],"tecno|spark 8t":[[null,"lcd",null,80.0,"regra"]],"itel|a05s":[[null,"lcd",null,65.0,"regra"]],"itel|a05i":[[null,"lcd",null,65.0,"regra"]],"honor|x5b":[[null,"lcd",null,80.0,"regra"],["ZL","lcd",null,85.0,"regra"]],"honor|x5b plus":[[null,"lcd",null,80.0,"regra"],["ZL","lcd",null,85.0,"regra"]],"honor|x6":[[null,"lcd",null,85.0,"regra"]],"honor|x6s":[[null,"lcd",null,85.0,"regra"]],"tcl|20b":[[null,"lcd",null,95.0,"regra"]],"tcl|20xe":[[null,"lcd",null,95.0,"regra"]],"tcl|20r":[[null,"lcd",null,95.0,"regra"]],"tcl|30xe":[[null,"lcd",null,95.0,"regra"]],"tcl|20y":[[null,"lcd",null,90.0,"regra"]],"tcl|20e":[[null,"lcd",null,90.0,"regra"]],"tcl|30e":[[null,"lcd",null,90.0,"regra"]],"tcl|30se":[[null,"lcd",null,90.0,"regra"]],"tcl|405":[[null,"lcd",null,100.0,"regra"]],"tcl|406":[[null,"lcd",null,100.0,"regra"]],"tcl|408":[[null,"lcd",null,100.0,"regra"]],"tcl|l10":[[null,"lcd",null,90.0,"regra"]],"tcl|l10pro":[[null,"lcd",null,90.0,"regra"]],"alcatel|3h":[[null,"lcd",null,90.0,"regra"]],"alcatel|5h":[[null,"lcd",null,90.0,"regra"]],"zte|a51":[[null,"lcd",null,85.0,"regra"]],"zte|a71":[[null,"lcd",null,85.0,"regra"]],"zte|v30 vita":[[null,"lcd",null,85.0,"regra"]],"zte|v20 smfart":[[null,"lcd",null,85.0,"regra"]],"apple|iphone 11":[[null,"lcd",null,55.0,"regra"],["Tyrus","lcd",null,60.0,"regra"],["Titan","lcd",null,75.0,"regra"]],"apple|iphone 13":[["ZL/Diamonds","oled",null,210.0,"regra"],["Vibe","oled",null,240.0,"regra"],["Soft","oled",null,250.0,"regra"],["C.Eprom Vibe/Titan","oled",null,290.0,"regra"],[null,"lcd",null,80.0,"fora"],["ZL","lcd",null,95.0,"fora"],["Tyrus","lcd",null,100.0,"fora"],["Diamonds/Titan FHD","lcd",null,120.0,"fora"]],"apple|iphone 12":[["DD","oled",null,200.0,"regra"],["Soft Kelai","oled",null,220.0,"regra"],["Titan/Vibe","oled",null,230.0,"regra"],["Diamonds C.Eprom Titan/Vibe","oled",null,250.0,"regra"],["avibe","lcd",null,80.0,"fora"],["Diamonds/JK","lcd",null,90.0,"fora"],["Inoxx","lcd",null,100.0,"fora"]],"apple|iphone xr":[["Vibe","lcd",null,65.0,"regra"],["Titan/Inoxx","lcd",null,75.0,"regra"]],"apple|iphone 14":[["ZL","oled",null,230.0,"regra"],["Titan/JK","oled",null,240.0,"regra"],["Soft Titan","oled",null,260.0,"regra"],["C.Eprom Titan/vibe","oled",null,300.0,"regra"],["Inoxx/Titan/Diamonds","lcd",null,120.0,"fora"]],"apple|iphone 8 plus":[[null,"lcd",null,50.0,"regra"],["Inoxx","lcd",null,80.0,"regra"],["Diamonds","lcd",null,85.0,"regra"]],"apple|iphone 11 pro max":[["Vibe/Kelai","oled",null,200.0,"regra"],["Soft","oled",null,220.0,"regra"],["Tyrus","lcd",null,75.0,"fora"],["Vibe","lcd",null,80.0,"fora"],["ZL","lcd",null,85.0,"fora"],["Diamonds/Titan","lcd",null,90.0,"fora"]],"apple|iphone 16":[["Soft Diamonds","oled",null,390.0,"regra"],["ZL","lcd",null,150.0,"fora"]],"apple|iphone 14 pro max":[["Kelai","oled",null,260.0,"regra"],["Soft Diamonds","oled",null,300.0,"regra"],["C.Eprom Titan","oled",null,330.0,"regra"],["Tyrus","lcd",null,140.0,"fora"],["Diamonds","lcd",null,150.0,"fora"]],"apple|iphone 15 pro max":[["Soft Diamonds","oled",null,300.0,"regra"],["Inoxx/ NÍN","oled",null,320.0,"regra"],["Com Eprom Vibe","oled",null,490.0,"regra"],["Diamonds","lcd",null,160.0,"fora"]],"apple|iphone 12 pro max":[["Kelai Vibe","oled",null,260.0,"regra"],["Diamonds Soft","oled",null,300.0,"regra"],["C.Eprom Vibe","oled",null,320.0,"regra"],["Diamonds","oled",null,330.0,"regra"],[null,"lcd",null,90.0,"fora"],["Diamonds","lcd",null,110.0,"fora"],["Tyrus","lcd",null,120.0,"fora"]],"apple|iphone 13 pro max":[["DD","oled",null,250.0,"regra"],["Kelai","oled",null,260.0,"regra"],["Vibe","oled",null,280.0,"regra"],["Soft Diamonds/Vibe","oled",null,280.0,"regra"],["C.Eprom Titan","oled",null,330.0,"regra"],["Diamonds","lcd",null,130.0,"fora"],["JK","lcd",null,170.0,"fora"]],"apple|iphone 15":[["soft","oled",null,330.0,"regra"],["C/Eprom","oled",null,460.0,"regra"],[null,"lcd",null,110.0,"fora"],["Diamonds","lcd",null,130.0,"fora"]],"apple|iphone 15 pro":[["Diamonds","oled",null,230.0,"regra"],["Kelai","oled",null,300.0,"regra"],["Soft Diamonds","oled",null,330.0,"regra"],["Com Eprom Diamonds","oled",null,590.0,"regra"],["Tyrus","lcd",null,150.0,"fora"],["JK","lcd",null,200.0,"fora"]],"apple|iphone x":[["Diamonds","oled",null,150.0,"regra"],[null,"lcd",null,60.0,"fora"],["Titan/Inox","lcd",null,75.0,"fora"]],"apple|iphone 12 pro":[["DD","oled",null,200.0,"regra"],["Soft Kelai","oled",null,220.0,"regra"],["Titan/Vibe","oled",null,230.0,"regra"],["Diamonds C.Eprom Titan/Vibe","oled",null,250.0,"regra"],["avibe","lcd",null,80.0,"fora"],["Diamonds/JK","lcd",null,90.0,"fora"],["Inoxx","lcd",null,100.0,"fora"]],"apple|iphone 8":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],["C.Verde","lcd",null,65.0,"regra"]],"apple|iphone 7":[[null,"lcd",null,45.0,"regra"],["ZL","lcd",null,55.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],["C.Verde","lcd",null,75.0,"regra"]],"apple|iphone 16 pro max":[["Kelai","oled",null,700.0,"regra"],["Diamonds soft","oled",null,700.0,"regra"],["C/Eprom Vibe","oled",null,800.0,"regra"],["tyrus","lcd",null,260.0,"fora"],["Diamonds","lcd",null,260.0,"fora"],["Asugar","lcd",null,280.0,"fora"]],"apple|iphone 17 pro max":[["Soft Titan","oled",null,750.0,"regra"],[null,"lcd",null,300.0,"fora"],["Diamonds","lcd",null,330.0,"fora"]],"apple|iphone 14 pro":[["Inox","oled",null,290.0,"regra"],["Soft Inox","oled",null,340.0,"regra"],["Inox","lcd",null,120.0,"fora"]],"apple|iphone se":[[null,"lcd",null,50.0,"regra"],["Diamonds","lcd",null,60.0,"regra"],["C.Verde","lcd",null,65.0,"regra"]],"apple|iphone xs max":[[null,"oled",null,null,"regra"],[null,"lcd",null,75.0,"fora"],["Titan","lcd",null,90.0,"fora"],["ZL","lcd",null,100.0,"fora"]],"apple|iphone 16 pro":[["DD","oled",null,400.0,"regra"],["ZL","oled",null,550.0,"regra"],["Diamonds 120HZ","lcd",null,240.0,"fora"]],"samsung|galaxy a15 5g":[["Vibe","oled",null,170.0,"regra"],["Vibe/ZL","oled","com aro",190.0,"regra"],[null,"lcd",null,50.0,"fora"],["Titan/Diamonds","lcd",null,60.0,"fora"],[null,"lcd","com aro",60.0,"fora"],["Titan Tled","lcd","com aro",80.0,"fora"],["ZL","lcd","com aro",100.0,"fora"]],"apple|iphone 12 mini":[["Vibe","oled",null,300.0,"regra"],["Diamonds","lcd",null,120.0,"fora"],["JK","lcd",null,180.0,"fora"]],"apple|iphone 13 pro":[["Kelai ZL","oled",null,260.0,"regra"],["Soft Diamonds","oled",null,290.0,"regra"],["soft C.Eprom vibe","oled",null,350.0,"regra"],["Tyrus","lcd",null,100.0,"fora"],["Inoxx","lcd",null,120.0,"fora"]],"apple|iphone 11 pro":[["Vibe","oled",null,160.0,"regra"],["Tyrus","lcd",null,75.0,"fora"],["Diamonds","lcd",null,null,"fora"]],"apple|iphone xs":[["Vibe","oled",null,160.0,"regra"],["Diamonds","lcd",null,85.0,"fora"]]};

    function opcoesTelaCompra() {
        const candidatos = [];
        if (COMPRA.selecionado) {
            candidatos.push(normalizarBuscaCompra(COMPRA.selecionado.marca) + '|' +
                normalizarBuscaCompra(COMPRA.selecionado.modelo));
        }
        const modelo = modeloConfigCompra();
        if (modelo && COMPRA.dados) {
            const ap = encontrarAparelhoCompra(COMPRA.dados.aparelhos, modelo);
            if (ap) candidatos.push(normalizarBuscaCompra(ap.marca) + '|' + normalizarBuscaCompra(ap.modelo));
        }
        const modeloNorm = normalizarBuscaCompra(modelo);
        if (modeloNorm) {
            Object.keys(TELAS_CS_HELPER).forEach(k => {
                if (k.endsWith('|' + modeloNorm)) candidatos.push(k);
            });
        }
        for (const chave of candidatos) {
            const lista = TELAS_CS_HELPER[chave];
            if (Array.isArray(lista) && lista.length) {
                return lista.map(o => ({ v: o[0], t: o[1], a: o[2], p: o[3], r: o[4] }));
            }
        }
        return [];
    }

    function rotuloOpcaoTelaCompra(o) {
        const marca = o.v || (o.t === 'oled' ? 'OLED sem marca'
            : o.t === 'lcd' ? 'incel/HD sem marca' : 'padrão sem marca');
        const tipo = o.t === 'oled' ? 'OLED' : o.t === 'lcd' ? 'LCD' : null;
        return [marca, tipo && !marca.toLowerCase().includes(tipo.toLowerCase()) ? tipo : null, o.a]
            .filter(Boolean).join(' · ');
    }

    // Preços já cotados pra uma peça (bateria, câmera etc.): padrão salvo
    // dele + custos dos vereditos salvos do modelo, sem repetir valor.
    function opcoesHistoricoCompra(defeitoId) {
        const modelo = modeloConfigCompra();
        if (!modelo) return [];
        const opcoes = [];
        const vistos = new Set();
        const adicionar = (valor, fonte) => {
            const n = numeroAvaliacao(valor);
            if (n === null || vistos.has(n)) return;
            vistos.add(n);
            opcoes.push({ p: n, fonte });
        };
        const cfg = configModeloAvaliacao(modelo);
        if (cfg.custos && cfg.custos[defeitoId] !== undefined) {
            adicionar(cfg.custos[defeitoId], 'teu padrão salvo');
        }
        const padrao = PADRAO_AVALIACAO[modelo];
        if (padrao && padrao.custos && padrao.custos[defeitoId] !== undefined) {
            adicionar(padrao.custos[defeitoId], 'teu padrão');
        }
        registrosVereditoModelo(modelo).slice().reverse().forEach(r => {
            (r.defeitos || []).forEach(d => {
                if (d && d.id === defeitoId) {
                    adicionar(d.custo, 'histórico ' + formatarDataVeredito(r.salvoEm));
                }
            });
        });
        return opcoes;
    }

    function htmlDropdownCompra(d) {
        if (d.alerta || d.livre) return '';
        const aberto = COMPRA.dropdownAberto === d.id;
        let opcoesHtml = '';
        let temOpcoes = false;
        if (d.id === 'tela') {
            const opcoes = opcoesTelaCompra();
            temOpcoes = opcoes.length > 1;
            if (temOpcoes && aberto) {
                const custoAtual = numeroAvaliacao(COMPRA.custos.tela);
                opcoesHtml = opcoes.map(o => {
                    const clicavel = o.r !== 'fora' && o.p !== null && o.p !== undefined;
                    const selo = o.r === 'regra'
                        ? '<span style="color:#31a24c;font-weight:bold;">✓ segue a regra</span>'
                        : o.r === 'fora'
                            ? `<span style="color:#ff6b6b;font-weight:bold;">⚠ ${o.t === 'lcd' ? 'LCD em aparelho OLED' : 'OLED em aparelho LCD'} — fora da regra</span>`
                            : '<span style="color:#e6a100;font-weight:bold;">? tipo sem dado — confere antes</span>';
                    const emUso = custoAtual !== null && o.p === custoAtual;
                    return `<button type="button" class="compra-opcao" data-defeito="tela" data-valor="${o.p === null || o.p === undefined ? '' : esc(o.p)}" ${clicavel ? '' : 'disabled'} title="${clicavel ? 'Usar este preço como custo da tela' : 'Fora da regra/sem preço: visível, mas não entra na conta'}" style="display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;text-align:left;background:${o.r === 'regra' ? 'rgba(49,162,76,0.10)' : 'rgba(255,255,255,0.02)'};border:1px solid ${emUso ? '#a78bfa' : o.r === 'regra' ? 'rgba(49,162,76,0.55)' : '#3e4042'};border-radius:6px;color:#e4e6eb;font-size:11px;padding:6px 8px;cursor:${clicavel ? 'pointer' : 'default'};opacity:${o.r === 'fora' ? '0.78' : '1'};box-sizing:border-box;">
                        <span style="min-width:0;"><b>${esc(rotuloOpcaoTelaCompra(o))}</b> ${selo}${emUso ? ' <span style="color:#a78bfa;font-weight:bold;">· em uso</span>' : ''}</span>
                        <b style="white-space:nowrap;">${o.p === null || o.p === undefined ? 'sem preço na lista' : esc(reaisAvaliacao(o.p))}</b>
                    </button>`;
                }).join('');
                opcoesHtml = `<div style="font-size:10px;color:#8a8d91;line-height:1.4;">Opções de tela na CS CELL (dez/2026) — toca numa ✓ pra usar o preço. Fora da regra fica visível, mas não entra na conta.</div>` + opcoesHtml;
            }
        } else {
            const opcoes = opcoesHistoricoCompra(d.id);
            temOpcoes = opcoes.length > 1;
            if (temOpcoes && aberto) {
                const custoAtual = numeroAvaliacao(COMPRA.custos[d.id]);
                opcoesHtml = opcoes.map(o => `<button type="button" class="compra-opcao" data-defeito="${d.id}" data-valor="${esc(o.p)}" title="Usar este preço já cotado" style="display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;text-align:left;background:rgba(124,58,237,0.10);border:1px solid ${custoAtual === o.p ? '#a78bfa' : '#3e4042'};border-radius:6px;color:#e4e6eb;font-size:11px;padding:6px 8px;cursor:pointer;box-sizing:border-box;">
                        <span style="min-width:0;">${esc(o.fonte)}${custoAtual === o.p ? ' <span style="color:#a78bfa;font-weight:bold;">· em uso</span>' : ''}</span>
                        <b style="white-space:nowrap;">${esc(reaisAvaliacao(o.p))}</b>
                    </button>`).join('');
                opcoesHtml = `<div style="font-size:10px;color:#8a8d91;line-height:1.4;">Preços já cotados pra ${esc(d.rotulo.toLowerCase())} neste modelo — toca pra usar.</div>` + opcoesHtml;
            }
        }
        if (!temOpcoes) return '';
        const botao = `<button type="button" class="compra-dropdown-btn" data-defeito="${d.id}" title="Ver opções de ${esc(d.rotulo.toLowerCase())}" aria-expanded="${aberto ? 'true' : 'false'}" style="background:#3a3b3c;color:#e4e6eb;border:1px solid #7c3aed;border-radius:4px;width:22px;height:22px;padding:0;cursor:pointer;font-size:11px;flex-shrink:0;">${aberto ? '▴' : '▾'}</button>`;
        const painel = aberto
            ? `<div style="display:flex;flex-direction:column;gap:4px;margin:2px 0 4px 22px;background:#1c1e21;border:1px solid #3e4042;border-radius:6px;padding:6px;">${opcoesHtml}</div>`
            : '';
        return { botao, painel };
    }

    function renderizarCalcCompra() {
        const calc = document.getElementById('compra-calc');
        if (!calc) return;
        const estiloInputNum = 'width: 64px; background: #1c1e21; border: 1px solid #3e4042; border-radius: 3px; color: #fff; font-size: 11px; padding: 2px 4px; outline: none; box-sizing: border-box; text-align: right;';
        const linhas = DEFEITOS_AVALIACAO.map(d => {
            const custo = (COMPRA.custos[d.id] !== undefined && COMPRA.custos[d.id] !== null)
                ? COMPRA.custos[d.id] : d.custoPadrao;
            const corRotulo = d.alerta ? '#ff6b6b' : '#e4e6eb';
            const campoCusto = d.alerta
                ? '<span style="width: 64px; text-align: right; color: #ff6b6b; font-size: 10px; font-weight: bold;">DESCARTAR</span>'
                : `<input type="number" min="0" step="5" class="compra-custo" data-defeito="${d.id}" value="${custo === undefined || custo === null ? '' : esc(custo)}" placeholder="R$" style="${estiloInputNum}">`;
            if (d.livre) {
                const nomeLivre = (COMPRA.nomes && COMPRA.nomes[d.id]) || '';
                return `
                <div style="display: flex; align-items: center; gap: 6px; font-size: 11px; color: ${corRotulo};">
                    <input type="checkbox" class="compra-check" data-defeito="${d.id}" ${COMPRA.marcados.has(d.id) ? 'checked' : ''} style="margin: 0; flex-shrink: 0;">
                    <input type="text" class="compra-nome" data-defeito="${d.id}" value="${esc(nomeLivre)}" placeholder="Nomear defeito (ex.: placa)" style="flex-grow: 1; min-width: 0; background: #1c1e21; border: 1px solid #3e4042; border-radius: 3px; color: #fff; font-size: 11px; padding: 2px 4px; outline: none; box-sizing: border-box;">
                    ${campoCusto}
                </div>`;
            }
            const dropdown = htmlDropdownCompra(d);
            return `
                <div>
                <div style="display: flex; align-items: center; gap: 6px; font-size: 11px; color: ${corRotulo};">
                    <input type="checkbox" class="compra-check" data-defeito="${d.id}" ${COMPRA.marcados.has(d.id) ? 'checked' : ''} style="margin: 0; flex-shrink: 0; cursor: pointer;">
                    <span style="flex-grow: 1;">${esc(d.rotulo)}</span>
                    ${dropdown ? dropdown.botao : ''}
                    ${campoCusto}
                </div>
                ${dropdown ? dropdown.painel : ''}
                </div>`;
        }).join('');
        calc.innerHTML = `
            <div class="compra-historico-caixa" style="background: #242526; border: 1px solid #3e4042; border-radius: 8px; padding: 8px; display: flex; flex-direction: column; gap: 6px;">
                <div style="font-size: 11px; font-weight: bold; color: #e4e6eb;">🧮 Calculadora de compra</div>
                <div id="compra-resultado" style="background: #1c1e21; border: 1px solid #7c3aed; border-radius: 4px; padding: 6px; font-size: 11px; line-height: 1.5;"></div>
                <div style="display: flex; gap: 6px; align-items: center; justify-content: space-between;">
                    <label style="font-size: 11px; color: #b0b3b8;">Base de revenda${COMPRA.selecionado && COMPRA.selecionado.mediana !== null && COMPRA.selecionado.mediana !== undefined ? ' (mediana)' : ''}</label>
                    <input type="number" min="0" step="10" id="compra-base" value="${COMPRA.base === '' ? '' : esc(COMPRA.base)}" placeholder="R$" style="${estiloInputNum}">
                </div>
                <div style="display: flex; flex-direction: column; gap: 3px;">${linhas}</div>
                ${COMPRA.telaSugeridaCS !== null && COMPRA.telaSugeridaCS !== undefined ? '<div style="font-size: 10px; color: #8a8d91;">Tela com a CS mais barata como sugestão — edita pro teu valor de primeira linha que ele fica salvo no modelo.</div>' : ''}
                <textarea id="compra-observacao" rows="2" placeholder="Observação (ex.: vendedor confirmou Face ID com problema, bateria 97%)" style="width: 100%; background: #1c1e21; border: 1px solid #3e4042; border-radius: 6px; color: #fff; font-size: 11px; padding: 6px; outline: none; box-sizing: border-box; resize: vertical;">${esc(COMPRA.observacao || '')}</textarea>
                ${COMPRA.editandoVereditoId ? `<input type="text" id="compra-anuncio-url" value="${esc(COMPRA.anuncioUrlEditando || '')}" placeholder="Link do anúncio" style="width: 100%; background: #1c1e21; border: 1px solid #3e4042; border-radius: 6px; color: #fff; font-size: 11px; padding: 6px; outline: none; box-sizing: border-box;">
                <button id="compra-cancelar-edicao" style="width: 100%; background: none; color: #b0b3b8; border: 1px solid #3e4042; padding: 6px; font-weight: bold; border-radius: 6px; cursor: pointer; font-size: 11px;">Cancelar edição</button>` : ''}
                <button id="compra-salvar-obs" style="width: 100%; background: #7c3aed; color: #fff; border: none; padding: 7px; font-weight: bold; border-radius: 6px; cursor: pointer; font-size: 11px;">Salvar na observação</button>
                <button id="compra-salvar-veredito" title="Salva este veredito na tua base por aparelho, sem salvar o anúncio em Interesse" style="width: 100%; background: #3a3b3c; color: #e4e6eb; border: 1px solid #7c3aed; padding: 7px; font-weight: bold; border-radius: 6px; cursor: pointer; font-size: 11px;">${COMPRA.editandoVereditoId ? 'Salvar edição do veredito' : 'Salvar veredito do aparelho'}</button>
                <div id="compra-salvar-dica" style="font-size: 10px; color: #8a8d91; line-height: 1.4;"></div>
            </div>`;

        calc.querySelectorAll('input').forEach(inp => {
            ['keydown', 'keyup', 'keypress'].forEach(ev => inp.addEventListener(ev, e => e.stopPropagation()));
        });
        const inputBase = calc.querySelector('#compra-base');
        inputBase.addEventListener('input', () => {
            COMPRA.base = inputBase.value === '' ? '' : numeroAvaliacao(inputBase.value);
            COMPRA.camposEditados.add('base');
            persistirConfigCompra();
            atualizarResultadoCompra();
        });
        calc.querySelectorAll('.compra-custo').forEach(inp => {
            inp.addEventListener('input', () => {
                COMPRA.custos[inp.dataset.defeito] = inp.value === '' ? '' : numeroAvaliacao(inp.value);
                COMPRA.camposEditados.add(inp.dataset.defeito);
                persistirConfigCompra();
                atualizarResultadoCompra();
            });
        });
        calc.querySelectorAll('.compra-nome').forEach(inp => {
            inp.addEventListener('input', () => {
                COMPRA.nomes[inp.dataset.defeito] = inp.value;
                COMPRA.camposEditados.add('nome:' + inp.dataset.defeito);
                persistirConfigCompra();
                atualizarResultadoCompra();
            });
        });
        calc.querySelectorAll('.compra-check').forEach(chk => {
            chk.addEventListener('change', () => {
                if (chk.checked) {
                    COMPRA.marcados.add(chk.dataset.defeito);
                } else COMPRA.marcados.delete(chk.dataset.defeito);
                persistirEstadoCompra();
                atualizarResultadoCompra();
            });
        });
        calc.querySelectorAll('.compra-dropdown-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                COMPRA.dropdownAberto = COMPRA.dropdownAberto === btn.dataset.defeito
                    ? '' : btn.dataset.defeito;
                renderizarCalcCompra();
            });
        });
        calc.querySelectorAll('.compra-opcao').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const valor = numeroAvaliacao(btn.dataset.valor);
                if (valor === null) return;
                COMPRA.custos[btn.dataset.defeito] = valor;
                COMPRA.marcados.add(btn.dataset.defeito);
                COMPRA.camposEditados.add(btn.dataset.defeito);
                COMPRA.dropdownAberto = '';
                persistirConfigCompra();
                persistirEstadoCompra();
                renderizarCalcCompra();
            });
        });
        calc.querySelector('#compra-salvar-obs').addEventListener('click', () =>
            executarModulo('painelCompra', 'painel de compra', salvarNaObservacaoCompra));
        calc.querySelector('#compra-salvar-veredito').addEventListener('click', () =>
            executarModulo('painelCompra', 'painel de compra', salvarVereditoAparelho));
        const inputObs = calc.querySelector('#compra-observacao');
        if (inputObs) inputObs.addEventListener('input', () => { COMPRA.observacao = inputObs.value; });
        const inputUrl = calc.querySelector('#compra-anuncio-url');
        if (inputUrl) inputUrl.addEventListener('input', () => { COMPRA.anuncioUrlEditando = inputUrl.value; });
        const btnCancelar = calc.querySelector('#compra-cancelar-edicao');
        if (btnCancelar) btnCancelar.addEventListener('click', () => {
            COMPRA.editandoVereditoId = '';
            COMPRA.anuncioUrlEditando = '';
            COMPRA.observacao = '';
            renderizarPainelCompra();
        });
        atualizarResultadoCompra();
    }

    function atualizarResultadoCompra() {
        const caixa = document.getElementById('compra-resultado');
        const c = calcularAvaliacaoCompra(COMPRA.base, COMPRA.marcados, COMPRA.custos, COMPRA.nomes);
        COMPRA.calculoAtual = c;
        if (compraCorrespondeAoItem()) {
            AVALIACAO_ATUAL = {
                url: COMPRA.urlItem,
                texto: (c.alertas.length > 0 || c.teto !== null)
                    ? textoVereditoAvaliacao(modeloConfigCompra(), c, COMPRA.observacao) : ''
            };
        }
        const btnVeredito = document.getElementById('compra-salvar-veredito');
        if (btnVeredito) {
            const podeVeredito = !!modeloConfigCompra() && (c.alertas.length > 0 || c.teto !== null);
            btnVeredito.disabled = !podeVeredito;
            btnVeredito.style.opacity = podeVeredito ? '1' : '0.5';
            btnVeredito.style.cursor = podeVeredito ? 'pointer' : 'not-allowed';
        }
        const btn = document.getElementById('compra-salvar-obs');
        const dica = document.getElementById('compra-salvar-dica');
        if (btn) {
            const podeSalvar = !!COMPRA.urlItem && (c.alertas.length > 0 || c.teto !== null);
            btn.disabled = !podeSalvar;
            btn.style.opacity = podeSalvar ? '1' : '0.5';
            btn.style.cursor = podeSalvar ? 'pointer' : 'not-allowed';
        }
        if (dica) {
            dica.textContent = !COMPRA.urlItem
                ? 'Abra um anúncio pra salvar o veredito na observação dele.'
                : (c.alertas.length === 0 && c.teto === null)
                    ? 'Define a base de revenda pra conta fechar e liberar o salvar.'
                    : 'Grava o veredito na observação do anúncio aberto, no formato do painel.';
        }
        if (!caixa) return;
        if (c.alertas.length > 0) {
            caixa.innerHTML = c.alertas.map(d =>
                `<div style="color: #ff6b6b; font-weight: bold;">⛔ ${esc(d.alerta)}</div>`
            ).join('') + '<div style="color: #b0b3b8;">Não é desconto: é descarte, independente do preço.</div>';
            return;
        }
        if (c.base === null) {
            caixa.innerHTML = '<span style="color: #b0b3b8;">Sem base de revenda: digita a base (ou seleciona um aparelho com mediana) pra conta começar.</span>';
            return;
        }
        const linhaConta = (rotulo, valor, cor) =>
            `<div style="display: flex; justify-content: space-between; gap: 8px; color: ${cor || '#e4e6eb'};"><span>${esc(rotulo)}</span><b>${esc(valor)}</b></div>`;
        const linhasConta = [linhaConta('Base de revenda', reaisAvaliacao(c.base))]
            .concat(c.descontos.map(d => linhaConta('✕ ' + d.rotulo, '−' + reaisAvaliacao(d.custo), '#b0b3b8')))
            .concat([linhaConta('Total de descontos', '−' + reaisAvaliacao(c.totalDesconto), '#b0b3b8')]);
        const corTeto = c.teto > 0 ? '#31a24c' : '#ff6b6b';
        const textoTeto = c.teto > 0
            ? `Vale até <b>${reaisAvaliacao(c.teto)}</b>`
            : `Não vale: conta fechou em <b>${reaisAvaliacao(c.teto)}</b>`;
        caixa.innerHTML =
            `<div style="color: ${corTeto}; font-size: 15px; font-weight: bold;">${textoTeto}</div>` +
            linhasConta.join('');
    }


    // v0.57.21: "Salvar na observação" substitui o texto VISÍVEL na
    // hora do clique, além de gravar — campo Observações do Item
    // Aberto e anotação do card na grade (se estiverem na tela).
    // Não rouba foco: se ele estiver editando um dos campos, só o
    // valor muda e o cursor é mantido (limitado ao novo tamanho).
    function atualizarObservacaoVisivel(url, texto) {
        const aplicar = (campo) => {
            if (!campo || campo.value === texto) return;
            const focado = document.activeElement === campo;
            const ini = focado ? campo.selectionStart : null;
            const fim = focado ? campo.selectionEnd : null;
            campo.value = texto;
            if (focado && ini !== null) {
                try {
                    campo.setSelectionRange(Math.min(ini, texto.length), Math.min(fim, texto.length));
                } catch (e) { /* campo sem seleção: ignora */ }
            }
        };
        aplicar(document.getElementById('input-anotacao-aberto'));
        document.querySelectorAll('.hud-overlay-limpo').forEach(overlay => {
            if (overlay.getAttribute('data-fbmh-url') !== url) return;
            aplicar(overlay.querySelector('.input-comentario-hud'));
            if (overlay._ajustarAlturaNota) overlay._ajustarAlturaNota();
        });
    }

    // Grava o veredito na observação do item aberto reusando salvarNota
    // com descongelar (v0.57.35: mesmo efeito completo de Salvar
    // Interesse — não salvo salva, oculto/gelado/em contato volta pra
    // Interesse, título vira o modelo, sincroniza e redesenha
    // contadores/listas na hora sem expandir grupo).
    function salvarNaObservacaoCompra() {
        const url = extrairUrlAberto() || COMPRA.urlItem;
        if (!url) {
            notificar('📊 Abra um anúncio pra salvar o veredito na observação.', 'info');
            return;
        }
        COMPRA.urlItem = url;
        const c = calcularAvaliacaoCompra(COMPRA.base, COMPRA.marcados, COMPRA.custos, COMPRA.nomes);
        if (c.alertas.length === 0 && c.teto === null) {
            notificar('📊 Define a base de revenda antes de salvar o veredito.', 'info');
            return;
        }
        const texto = textoVereditoAvaliacao(modeloConfigCompra(), c, COMPRA.observacao);
        const notas = obterNotas();
        const ocultos = obterOcultos();
        const existente = notas[url] || ocultos[url] || null;
        const textarea = document.getElementById('input-anotacao-aberto');
        const obsAtual = (textarea && textarea.value.trim()) ||
            obsDeItem(existente) || observacaoExistente(url).texto || '';
        // Observação escrita à mão nunca é apagada sem ele confirmar;
        // veredito anterior da própria calculadora regravar direto.
        const ehVereditoAnterior = /^(.*❌ )?base R\$[\d.,]+ vale R\$[\d.,]+ se resto ok/.test(obsAtual.trim()) ||
            /^Base de revenda R\$[\d.,]+/.test(obsAtual.trim()) ||
            /^Vale até R\$[\d.,]+\nBase de revenda R\$[\d.,]+/.test(obsAtual.trim()) ||
            /DESCARTAR — /.test(obsAtual.trim());
        if (obsAtual.trim() && obsAtual.trim() !== texto.trim() && !ehVereditoAnterior) {
            if (!confirm('Já existe uma observação neste anúncio. Substituir pelo veredito da calculadora?')) return;
        }
        let titulo = existente ? existente.titulo : '';
        let preco = existente ? existente.preco : '';
        let localizacao = existente ? existente.localizacao : '';
        let imagem = existente ? existente.imagem : '';
        let vendedor = existente ? existente.vendedor : null;
        try {
            const raiz = selecionarRaizAnuncio(document);
            const dadosH1 = extrairDadosPorH1(raiz);
            if (dadosH1 && dadosH1.titulo) titulo = dadosH1.titulo;
            preco = extrairPrecoAssertivoDoc(document, '', true) || preco;
            localizacao = extrairLocalizacaoRegex(raiz.innerText || '') || localizacao;
            imagem = imagemAoVivo() || imagem;
            vendedor = extrairDadosVendedorAoVivo() || vendedor;
        } catch (e) { /* dados salvos bastam */ }
        persistirConfigCompra();
        persistirEstadoCompra(modeloConfigCompra());
        // Tempo real: o texto visível troca já no clique, antes de
        // gravar — sem recarregar, trocar de aba ou Atualizar.
        atualizarObservacaoVisivel(url, texto);
        salvarNota(url, texto, {
            titulo, preco, localizacao, imagem, vendedor,
            tituloDoModelo: modeloConfigCompra(),
            tituloOriginal: (existente && existente.tituloOriginal) || '',
            query: (existente && existente.query) || obterQueryAtualDaUrl(),
            historico: existente && existente.historico ? existente.historico.slice() : [],
            indisponivel: existente ? existente.indisponivel : false,
            vendido: existente ? existente.vendido : false,
            statusPreco: existente ? existente.statusPreco : 'igual'
        }, { descongelar: true, explicita: true });
        AVALIACAO_ATUAL = { url, texto };
        // Reaplica depois de gravar (cobre re-render no meio do caminho)
        // e o título visível acompanha o modelo salvo.
        atualizarObservacaoVisivel(url, texto);
        const modeloTitulo = modeloConfigCompra();
        const inputTitulo = document.getElementById('input-titulo-aberto');
        if (modeloTitulo && inputTitulo && document.activeElement !== inputTitulo) {
            inputTitulo.value = modeloTitulo;
        }
        notificar('📊 Veredito salvo na observação — anúncio em Interesse.', 'sucesso');
        processarAnuncios();
        // v0.57.35: contadores/listas na hora, sem expandir grupo
        // (redesenharAposGelada só redesenha preservando abertos).
        redesenharAposGelada();
        atualizarObservacaoVisivel(url, texto);
    }

    // =====================================================================
    // VEREDITO POR APARELHO (v0.57.16)
    // Base própria do Pedro: cada avaliação salva no painel de compra
    // vira um registro vinculado ao MODELO, sem salvar o anúncio em
    // Interesse/Ocultos e sem tocar no banco de anúncios nem na base de
    // revenda por modelo. Guardado em CHAVE_VEREDITOS_APARELHO:
    //   { <modelo normalizado>: { modelo, marca, registros: [...] } }
    // Registro: id, salvoEm (ISO), base, defeitos[{id,rotulo,custo}],
    // alertas[], combustivel, servico, vale (teto ou null), texto no
    // formato dele e anuncio {titulo, preco, url} como referência
    // opcional quando havia anúncio aberto.
    // =====================================================================
    function obterVereditosAparelho() {
        const v = GM_getValue(CHAVE_VEREDITOS_APARELHO, {});
        return (v && typeof v === 'object' && !Array.isArray(v)) ? v : {};
    }

    function chaveModeloVeredito(modelo) {
        return normalizarBuscaCompra(modelo);
    }

    function registrosVereditoModelo(modelo) {
        const grupo = obterVereditosAparelho()[chaveModeloVeredito(modelo)];
        return (grupo && Array.isArray(grupo.registros)) ? grupo.registros : [];
    }

    function referenciaAnuncioCompra() {
        if (COMPRA.editandoVereditoId) {
            const urlEditada = String(COMPRA.anuncioUrlEditando || '').trim();
            return urlEditada ? { titulo: '', preco: '', url: urlEditada } : null;
        }
        const url = extrairUrlAberto() || COMPRA.urlItem;
        if (!url) return null;
        const notas = obterNotas();
        const ocultos = obterOcultos();
        const existente = notas[url] || ocultos[url] || null;
        let titulo = existente ? (existente.titulo || '') : '';
        let preco = existente ? (existente.preco || '') : '';
        try {
            const raiz = selecionarRaizAnuncio(document);
            const dadosH1 = extrairDadosPorH1(raiz);
            if (dadosH1 && dadosH1.titulo) titulo = dadosH1.titulo;
            preco = extrairPrecoAssertivoDoc(document, '', true) || preco;
        } catch (e) { /* referência é opcional */ }
        return { titulo: titulo || '', preco: preco || '', url };
    }

    function salvarVereditoAparelho() {
        const modelo = modeloConfigCompra();
        if (!modelo) {
            notificar('📊 Busca ou seleciona um aparelho antes de salvar o veredito.', 'info');
            return;
        }
        const c = calcularAvaliacaoCompra(COMPRA.base, COMPRA.marcados, COMPRA.custos, COMPRA.nomes);
        if (c.alertas.length === 0 && c.teto === null) {
            notificar('📊 Define a base de revenda antes de salvar o veredito do aparelho.', 'info');
            return;
        }
        persistirConfigCompra();
        const custoDe = (ids) => {
            const d = c.descontos.find(x => ids.includes(x.id));
            return d ? d.custo : null;
        };
        const observacao = String(COMPRA.observacao || '').trim();
        const todos = obterVereditosAparelho();
        const chave = chaveModeloVeredito(modelo);
        if (!todos[chave]) {
            todos[chave] = {
                modelo,
                marca: COMPRA.selecionado ? (COMPRA.selecionado.marca || '') : '',
                registros: []
            };
        }
        const editandoId = COMPRA.editandoVereditoId;
        const existente = editandoId
            ? todos[chave].registros.find(r => r && r.id === editandoId) : null;
        const registro = {
            id: existente ? existente.id
                : 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
            salvoEm: existente ? existente.salvoEm : new Date().toISOString(),
            atualizadoEm: new Date().toISOString(),
            base: c.base,
            defeitos: c.descontos.map(d => ({ id: d.id, rotulo: d.rotulo, custo: d.custo })),
            alertas: c.alertas.map(d => ({ id: d.id, rotulo: d.rotulo })),
            combustivel: custoDe(['combustivel']),
            servico: custoDe(['maoObra']),
            vale: c.alertas.length > 0 ? null : c.teto,
            observacao,
            // Servidor não tem campo observação separado: vai embutida
            // no texto (e no campo local observacao pra editar depois).
            texto: textoVereditoAvaliacao(modelo, c, observacao),
            anuncio: referenciaAnuncioCompra() || (existente ? existente.anuncio : null)
        };
        if (existente) {
            // Edição mantém o mesmo id: upsert no Neon pelo mesmo id.
            if (registro.anuncio && existente.anuncio) {
                registro.anuncio = Object.assign({}, existente.anuncio, registro.anuncio,
                    { titulo: registro.anuncio.titulo || existente.anuncio.titulo || '',
                      preco: registro.anuncio.preco || existente.anuncio.preco || '' });
            }
            todos[chave].registros = todos[chave].registros.map(r =>
                (r && r.id === existente.id) ? registro : r);
        } else {
            todos[chave].registros.push(registro);
        }
        GM_setValue(CHAVE_VEREDITOS_APARELHO, todos);
        try { agendarSyncMotor(existente ? 'editar' : 'salvar'); } catch (e) { /* acessório */ }
        COMPRA.editandoVereditoId = '';
        COMPRA.anuncioUrlEditando = '';
        COMPRA.observacao = '';
        COMPRA.historicoModelo = modelo;
        COMPRA.historicoAberto = true;
        renderizarPainelCompra();
        notificar(c.alertas.length > 0
            ? `Veredito ${existente ? 'editado' : 'do aparelho salvo'}: ${modelo} DESCARTAR`
            : `Veredito ${existente ? 'editado' : 'do aparelho salvo'}: ${modelo} vale até ${reaisAvaliacao(Math.max(c.teto, 0))}`, 'sucesso');
    }

    // Editar avaliação salva (v0.57.44): carrega o registro na
    // calculadora (defeitos, base, observação, link) e o salvar grava
    // por cima mantendo o mesmo id.
    function editarVereditoAparelho(modelo, id) {
        const registro = registrosVereditoModelo(modelo).find(r => r && r.id === id);
        if (!registro) return;
        COMPRA.base = (registro.base === null || registro.base === undefined) ? '' : registro.base;
        COMPRA.baseSugerida = false;
        COMPRA.custos = custosIniciaisCompra(modelo);
        (registro.defeitos || []).forEach(d => {
            if (d && d.id) COMPRA.custos[d.id] = d.custo;
        });
        COMPRA.nomes = nomesIniciaisCompra(modelo);
        (registro.defeitos || []).forEach(d => {
            if (d && d.id === 'livre' && d.rotulo) COMPRA.nomes.livre = d.rotulo;
        });
        COMPRA.marcados = migrarMarcadosAvaliacao(
            (registro.defeitos || []).map(d => d && d.id)
                .concat((registro.alertas || []).map(d => d && d.id)));
        COMPRA.observacao = registro.observacao || '';
        COMPRA.editandoVereditoId = registro.id;
        COMPRA.anuncioUrlEditando = (registro.anuncio && registro.anuncio.url) || '';
        COMPRA.telaSugeridaCS = null;
        COMPRA.camposEditados = new Set();
        COMPRA.historicoModelo = modelo;
        COMPRA.historicoAberto = true;
        renderizarPainelCompra();
        notificar(`✏️ Editando veredito de ${modelo} — ajusta e salva a edição.`, 'info');
    }

    function excluirVereditoAparelho(modelo, id) {
        const todos = obterVereditosAparelho();
        const chave = chaveModeloVeredito(modelo);
        const grupo = todos[chave];
        if (!grupo || !Array.isArray(grupo.registros)) return;
        // Sem prompt de confirmação (v0.57.23, pedido do Pedro): apaga direto.
        grupo.registros = grupo.registros.filter(r => r && r.id !== id);
        if (!grupo.registros.length) delete todos[chave];
        GM_setValue(CHAVE_VEREDITOS_APARELHO, todos);
        try {
            const fila = obterFilaMotor();
            fila.excluir.push({ id, modelo });
            salvarFilaMotor(fila);
            agendarSyncMotor('excluir');
        } catch (e) { /* acessório */ }
        // Excluir mantém a lista aberta e atualizada pra gerenciar o resto.
        COMPRA.historicoModelo = modelo;
        COMPRA.historicoAberto = grupo.registros.length > 0;
        renderizarHistoricoCompra();
        notificar(`Veredito excluído: ${modelo}`, 'info');
    }

    function limparVereditosModelo(modelo) {
        const todos = obterVereditosAparelho();
        const chave = chaveModeloVeredito(modelo);
        if (!todos[chave]) return;
        // Sem prompt de confirmação (v0.57.23, pedido do Pedro): apaga direto.
        delete todos[chave];
        GM_setValue(CHAVE_VEREDITOS_APARELHO, todos);
        try {
            const fila = obterFilaMotor();
            fila.limpar.push({ modelo, em: new Date().toISOString() });
            salvarFilaMotor(fila);
            agendarSyncMotor('limpar');
        } catch (e) { /* acessório */ }
        COMPRA.historicoAberto = false;
        renderizarHistoricoCompra();
        notificar(`Histórico de vereditos limpo: ${modelo}`, 'info');
    }


    // =====================================================================
    // MOTOR FASE 2 (v0.57.24): vereditos e bases no banco Neon.
    // Mesmo token/origem do sync de salvos. Salvar/excluir/limpar/base
    // agenda envio (debounce); abrir o painel ou trocar de modelo busca
    // e funde. Fusão: veredito por id (banco completa o local, local
    // sobe o que falta — primeira sincronização sobe o que já existe,
    // sem duplicar); exclusão é tombstone e limpar é marca temporal,
    // então cópia velha offline não ressuscita; base mais recente
    // vence por baseAtualizadoEm (base antiga sem carimbo sobe com
    // data mínima e só entra se o banco não tiver uma mais nova).
    // Offline/sem token: tudo continua local, a fila guarda
    // exclusões/limpezas e a próxima abertura tenta de novo.
    // =====================================================================
    let motorTimer = null;
    let motorSincronizando = false;
    let motorUltimoSyncEm = 0;

    function obterFilaMotor() {
        const f = GM_getValue(CHAVE_MOTOR_FILA, null);
        return (f && typeof f === 'object')
            ? { excluir: Array.isArray(f.excluir) ? f.excluir : [],
                limpar: Array.isArray(f.limpar) ? f.limpar : [],
                pendente: !!f.pendente, ultimoOkEm: f.ultimoOkEm || 0 }
            : { excluir: [], limpar: [], pendente: false, ultimoOkEm: 0 };
    }
    function salvarFilaMotor(fila) {
        try { GM_setValue(CHAVE_MOTOR_FILA, fila); } catch (e) { /* acessório */ }
    }
    function motorEndpoint(caminho) {
        try {
            const cfg = obterConfigSync();
            return new URL(cfg.endpoint || SYNC_ENDPOINT_PADRAO).origin + caminho;
        } catch (e) {
            return 'https://boardview-pj-mobile.vercel.app' + caminho;
        }
    }
    function requisicaoMotor(metodo, caminho, dados) {
        return new Promise((resolve, reject) => {
            const token = (obterConfigSync() && obterConfigSync().token) || '';
            if (!token) { reject(new Error('sem token')); return; }
            GM_xmlhttpRequest({
                method: metodo,
                url: motorEndpoint(caminho),
                headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
                data: dados === undefined ? undefined : JSON.stringify(dados),
                timeout: 20000,
                onload: (resp) => {
                    let corpo = null;
                    try { corpo = JSON.parse(resp.responseText); } catch (e) { corpo = null; }
                    if (resp.status >= 200 && resp.status < 300) resolve(corpo || {});
                    else reject(new Error('HTTP ' + resp.status));
                },
                onerror: () => reject(new Error('rede')),
                ontimeout: () => reject(new Error('timeout'))
            });
        });
    }
    function coletarVereditosLocaisMotor() {
        const lista = [];
        Object.values(obterVereditosAparelho()).forEach(grupo => {
            if (!grupo || !Array.isArray(grupo.registros)) return;
            grupo.registros.forEach(r => {
                if (r && r.id) lista.push(Object.assign({}, r, {
                    modelo: grupo.modelo || '', marca: grupo.marca || ''
                }));
            });
        });
        return lista;
    }
    function coletarBasesLocaisMotor() {
        const cfg = obterConfigAvaliacao();
        const lista = [];
        const vistos = new Set();
        Object.entries(cfg).forEach(([modelo, c]) => {
            if (!c || typeof c !== 'object') return;
            const temBase = c.base !== undefined && c.base !== null && c.base !== '';
            if (!temBase && !c.baseAtualizadoEm) return;
            vistos.add(chaveModeloVeredito(modelo));
            lista.push({ modelo, valor: temBase ? numeroAvaliacao(c.base) : null,
                         atualizadoEm: c.baseAtualizadoEm || '1970-01-01T00:00:00.000Z' });
        });
        Object.entries(PADRAO_AVALIACAO).forEach(([modelo, padrao]) => {
            if (vistos.has(chaveModeloVeredito(modelo))) return;
            lista.push({ modelo, valor: padrao.base,
                         atualizadoEm: '1970-01-01T00:00:00.000Z' });
        });
        return lista;
    }
    // Fichas de peças por modelo (v0.57.44): base + custo de cada peça
    // nomeada, na tabela calculadora_pecas do Neon. Só sobe modelo com
    // valor dele (config salva ou padrão); carimbo antigo/epoch não
    // sobrescreve ficha mais nova no servidor (mais recente vence).
    function coletarFichasLocaisMotor() {
        const cfg = obterConfigAvaliacao();
        const lista = [];
        const vistos = new Set();
        const montar = (modelo, c, marca) => {
            const pecas = {};
            Object.entries((c && c.custos) || {}).forEach(([id, valor]) => {
                if (id === 'vidroTraseiro') id = 'vidroTampa';
                if (valor === '' || valor === null || valor === undefined) return;
                const n = numeroAvaliacao(valor);
                if (n === null) return;
                const nomeLivre = id === 'livre' && c.nomes && String(c.nomes.livre || '').trim();
                pecas[id] = nomeLivre ? { custo: n, rotulo: String(c.nomes.livre).trim() } : n;
            });
            const temBase = c && c.base !== undefined && c.base !== null && c.base !== '';
            if (!temBase && !Object.keys(pecas).length) return;
            vistos.add(chaveModeloVeredito(modelo));
            lista.push({
                modelo, marca: marca || '',
                base: temBase ? numeroAvaliacao(c.base) : null,
                pecas,
                atualizadoEm: (c && (c.atualizadoEm || c.baseAtualizadoEm)) ||
                    '1970-01-01T00:00:00.000Z'
            });
        };
        Object.entries(cfg).forEach(([modelo, c]) => {
            if (c && typeof c === 'object') montar(modelo, c, c.marca || '');
        });
        Object.entries(PADRAO_AVALIACAO).forEach(([modelo, padrao]) => {
            if (!vistos.has(chaveModeloVeredito(modelo))) montar(modelo, padrao, 'Apple');
        });
        return lista;
    }
    // Funde fichas do banco na config local: mais recente vence por
    // modelo. Ficha adotada pré-carrega na calculadora se for o modelo
    // em tela (sem apagar edição em andamento dele).
    function fundirFichasMotor(fichas) {
        if (!Array.isArray(fichas) || !fichas.length) return 0;
        const cfg = obterConfigAvaliacao();
        let mudancas = 0;
        fichas.forEach(f => {
            if (!f || !f.modelo) return;
            const chave = chaveModeloVeredito(f.modelo);
            const chaveLocal = Object.keys(cfg).find(k => chaveModeloVeredito(k) === chave) || f.modelo;
            const local = cfg[chaveLocal] || {};
            const carimboLocal = local.atualizadoEm || local.baseAtualizadoEm ||
                '1970-01-01T00:00:00.000Z';
            if (String(f.atualizadoEm || '') <= carimboLocal) return;
            const custos = {};
            const nomes = Object.assign({}, local.nomes || {});
            Object.entries(f.pecas || {}).forEach(([id, valor]) => {
                if (valor && typeof valor === 'object') {
                    const n = numeroAvaliacao(valor.custo);
                    if (n !== null) custos[id] = n;
                    if (valor.rotulo) nomes[id] = String(valor.rotulo);
                } else {
                    const n = numeroAvaliacao(valor);
                    if (n !== null) custos[id] = n;
                }
            });
            cfg[chaveLocal] = Object.assign({}, local, {
                base: (f.base === null || f.base === undefined) ? (local.base ?? '') : f.base,
                baseAtualizadoEm: f.atualizadoEm,
                atualizadoEm: f.atualizadoEm,
                custos: Object.assign({}, local.custos || {}, custos),
                nomes
            });
            mudancas++;
            if (chaveModeloVeredito(modeloConfigCompra()) === chave &&
                !COMPRA.camposEditados.size && !COMPRA.editandoVereditoId) {
                const cfgModelo = configModeloAvaliacao(chaveLocal);
                COMPRA.base = cfgModelo.base;
                COMPRA.baseSugerida = false;
                COMPRA.custos = custosIniciaisCompra(chaveLocal);
                COMPRA.nomes = nomesIniciaisCompra(chaveLocal);
                COMPRA.telaSugeridaCS = null;
            }
        });
        if (mudancas) {
            GM_setValue(CHAVE_AVALIACAO_CONFIG, cfg);
            renderizarPainelCompra();
        }
        return mudancas;
    }
    // Funde o estado do banco no local. Retorna quantas mudanças fez.
    function fundirEstadoMotor(estado) {
        if (!estado || typeof estado !== 'object') return 0;
        let mudancas = 0;
        const todos = obterVereditosAparelho();
        const excluidos = new Set((estado.excluidos || []).map(x => x && x.id).filter(Boolean));
        const limpos = {};
        (estado.historicoLimpo || []).forEach(x => {
            if (x && x.modeloNorm) limpos[x.modeloNorm] = x.limpoEm || '';
        });
        Object.keys(todos).forEach(chave => {
            const grupo = todos[chave];
            if (!grupo || !Array.isArray(grupo.registros)) return;
            const antes = grupo.registros.length;
            grupo.registros = grupo.registros.filter(r => r &&
                !excluidos.has(r.id) &&
                !(limpos[chave] && String(r.salvoEm || '') <= limpos[chave]));
            mudancas += antes - grupo.registros.length;
            if (!grupo.registros.length) delete todos[chave];
        });
        (estado.vereditos || []).forEach(v => {
            if (!v || !v.id || !v.modelo || excluidos.has(v.id)) return;
            const chave = chaveModeloVeredito(v.modelo);
            if (limpos[chave] && String(v.salvoEm || '') <= limpos[chave]) return;
            if (!todos[chave]) todos[chave] = { modelo: v.modelo, marca: v.marca || '', registros: [] };
            const registro = Object.assign({}, v);
            delete registro.modelo; delete registro.marca; delete registro.descartar;
            const indice = todos[chave].registros.findIndex(r => r && r.id === v.id);
            if (indice < 0) {
                todos[chave].registros.push(registro);
                mudancas++;
            } else {
                // Edição feita em outro lugar (ex.: Calculadora de
                // Compra) com carimbo mais novo substitui o mesmo id;
                // observação embutida no texto é preservada se a local
                // tinha campo próprio e a do banco não traz.
                const local = todos[chave].registros[indice];
                const carimboBanco = String(v.atualizadoEm || v.salvoEm || '');
                const carimboLocal = String(local.atualizadoEm || local.salvoEm || '');
                if (carimboBanco > carimboLocal) {
                    if (!registro.observacao && local.observacao &&
                        String(registro.texto || '').includes(local.observacao)) {
                        registro.observacao = local.observacao;
                    }
                    todos[chave].registros[indice] = registro;
                    mudancas++;
                }
            }
        });
        GM_setValue(CHAVE_VEREDITOS_APARELHO, todos);
        // Bases: mais recente vence; adotar a do banco atualiza a config
        // local (e a calculadora, se for o modelo em tela).
        const cfg = obterConfigAvaliacao();
        let cfgMudou = false;
        (estado.bases || []).forEach(b => {
            if (!b || !b.modelo) return;
            const chave = chaveModeloVeredito(b.modelo);
            const chaveLocal = Object.keys(cfg).find(k => chaveModeloVeredito(k) === chave) || b.modelo;
            const local = cfg[chaveLocal] || {};
            const carimboLocal = local.baseAtualizadoEm || '1970-01-01T00:00:00.000Z';
            if (String(b.atualizadoEm || '') > carimboLocal) {
                cfg[chaveLocal] = Object.assign({}, local, {
                    base: (b.valor === null || b.valor === undefined) ? '' : b.valor,
                    baseAtualizadoEm: b.atualizadoEm
                });
                cfgMudou = true;
                mudancas++;
                if (chaveModeloVeredito(modeloConfigCompra()) === chave) {
                    COMPRA.base = cfg[chaveLocal].base;
                }
            }
        });
        if (cfgMudou) GM_setValue(CHAVE_AVALIACAO_CONFIG, cfg);
        if (mudancas) renderizarPainelCompra();
        return mudancas;
    }
    function agendarSyncMotor(motivo, esperaMs) {
        try {
            const fila = obterFilaMotor();
            fila.pendente = true;
            salvarFilaMotor(fila);
            clearTimeout(motorTimer);
            motorTimer = setTimeout(() => { sincronizarMotor(motivo); },
                esperaMs === undefined ? 1500 : esperaMs);
        } catch (e) { /* sync nunca quebra o Helper */ }
    }
    async function sincronizarMotor(motivo) {
        try {
            const token = (obterConfigSync() && obterConfigSync().token) || '';
            if (!token || motorSincronizando) return;
            const fila = obterFilaMotor();
            // Troca de modelo não vira rajada: no máximo 1 busca/min,
            // salvo pendência de envio.
            if (motivo === 'modelo' && !fila.pendente &&
                Date.now() - motorUltimoSyncEm < 60000) return;
            motorSincronizando = true;
            const primeira = !fila.ultimoOkEm;
            for (const ex of fila.excluir) {
                await requisicaoMotor('DELETE',
                    '/api/vereditos?id=' + encodeURIComponent(ex.id) +
                    '&modelo=' + encodeURIComponent(ex.modelo || ''));
            }
            for (const li of fila.limpar) {
                await requisicaoMotor('DELETE',
                    '/api/vereditos?modelo=' + encodeURIComponent(li.modelo) +
                    '&em=' + encodeURIComponent(li.em || ''));
            }
            const vereditos = coletarVereditosLocaisMotor();
            const bases = coletarBasesLocaisMotor();
            const envio = await requisicaoMotor('POST', '/api/vereditos', { vereditos, bases });
            const fichas = coletarFichasLocaisMotor();
            await requisicaoMotor('POST', '/api/vereditos?recurso=pecas', { fichas });
            const estado = await requisicaoMotor('GET', '/api/vereditos');
            const estadoPecas = await requisicaoMotor('GET', '/api/vereditos?recurso=pecas');
            const mudancas = fundirEstadoMotor(estado) +
                fundirFichasMotor(estadoPecas && estadoPecas.fichas);
            motorUltimoSyncEm = Date.now();
            salvarFilaMotor({ excluir: [], limpar: [], pendente: false, ultimoOkEm: Date.now() });
            const totalBanco = (estado.vereditos || []).length;
            const totalBases = (estado.bases || []).length;
            const totalFichas = ((estadoPecas && estadoPecas.fichas) || []).length;
            if (primeira || mudancas > 0 || (envio && envio.gravados > 0 && motivo === 'abertura')) {
                notificar(`☁️ Vereditos, bases e fichas de peças sincronizados com o banco: ${totalBanco} veredito(s) · ${totalBases} base(s) · ${totalFichas} ficha(s).`,
                    'sucesso', { chave: 'motor-vereditos' });
            }
        } catch (e) {
            // Fila fica pendente: próxima abertura/salvamento tenta de novo.
            try {
                notificar('☁️ Vereditos guardados localmente — envio pro banco falhou (' +
                    (e && e.message ? e.message : e) + '), tenta de novo ao abrir o painel.',
                    'erro', { chave: 'motor-vereditos' });
            } catch (_) { /* feedback é acessório */ }
        } finally {
            motorSincronizando = false;
        }
    }

    function formatarDataVeredito(iso) {
        const d = new Date(iso);
        if (isNaN(d.getTime())) return '';
        const pad = (n) => String(n).padStart(2, '0');
        return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    // Histórico discreto do modelo em tela: uma linha de resumo; a lista
    // só abre no clique (divulgação progressiva, v0.57.14). Trocar de
    // modelo fecha a lista.
    function renderizarHistoricoCompra() {
        const caixa = document.getElementById('compra-historico');
        if (!caixa) return;
        const modelo = modeloConfigCompra();
        if (!modelo) { caixa.innerHTML = ''; return; }
        // Compara normalizado: re-render com grafia equivalente do
        // mesmo modelo não fecha a lista; só troca real de modelo fecha.
        if (chaveModeloVeredito(COMPRA.historicoModelo) !== chaveModeloVeredito(modelo)) {
            COMPRA.historicoModelo = modelo;
            COMPRA.historicoAberto = false;
        }
        const registros = registrosVereditoModelo(modelo)
            .slice().sort((a, b) => String(b.salvoEm || '').localeCompare(String(a.salvoEm || '')));
        if (!registros.length) {
            caixa.innerHTML = `<div style="font-size: 10px; color: #8a8d91; padding: 0 2px;">🗂 Nenhum veredito salvo pra ${esc(modelo)} ainda.</div>`;
            return;
        }
        const ultimo = registros[0];
        const resumoUltimo = (ultimo.alertas && ultimo.alertas.length)
            ? 'DESCARTAR'
            : `vale até ${reaisAvaliacao(Math.max(ultimo.vale || 0, 0))}`;
        const aberto = COMPRA.historicoAberto;
        const linhaHist = (rotulo, valor, cor, negrito) =>
            `<div style="display: flex; justify-content: space-between; gap: 8px; padding: 2px 0; border-bottom: 1px solid #2c2d2e; color: ${cor || '#e4e6eb'}; font-size: 11px;"><span>${esc(rotulo)}</span><span style="text-align: right; ${negrito ? 'font-weight: bold;' : ''}">${esc(valor)}</span></div>`;
        const itens = !aberto ? '' : registros.map(r => {
            const descartar = r.alertas && r.alertas.length;
            const defeitos = (r.defeitos || []).filter(d => d && d.id !== 'combustivel' && d.id !== 'maoObra');
            const servicos = (r.defeitos || []).filter(d => d && (d.id === 'combustivel' || d.id === 'maoObra'));
            const total = (r.defeitos || []).reduce((soma, d) => soma + (numeroAvaliacao(d && d.custo) || 0), 0);
            const linhas = [];
            if (r.base !== null && r.base !== undefined) linhas.push(linhaHist('Base de revenda', reaisAvaliacao(r.base), '#e4e6eb', true));
            defeitos.forEach(d => linhas.push(linhaHist('✕ ' + (d.rotulo || d.id), '−' + reaisAvaliacao(d.custo || 0), '#ff9d9d')));
            servicos.forEach(d => linhas.push(linhaHist('– ' + (d.rotulo || d.id), '−' + reaisAvaliacao(d.custo || 0), '#b0b3b8')));
            if ((r.defeitos || []).length) linhas.push(linhaHist('Total de descontos', '−' + reaisAvaliacao(total), '#b0b3b8', true));
            const titulo = descartar
                ? `<div style="color: #ff6b6b; font-weight: bold; font-size: 12px;">DESCARTAR — ${esc(r.alertas.map(d => (d.rotulo || d.id).toLowerCase()).join(' + '))}</div>`
                : `<div style="display: flex; justify-content: space-between; gap: 8px;"><span style="font-weight: bold; font-size: 12px;">Vale até</span><span style="color: #31a24c; font-weight: bold; font-size: 13px;">${esc(reaisAvaliacao(Math.max(r.vale || 0, 0)))}</span></div>`;
            const obs = r.observacao
                ? `<div style="font-size: 11px; color: #e4e6eb; padding-top: 3px; white-space: pre-wrap;">${esc(r.observacao)}</div>` : '';
            const ref = r.anuncio && r.anuncio.url
                ? `<div style="font-size: 10px; color: #8a8d91; padding-top: 2px;">ref.: <a href="${esc(r.anuncio.url)}" target="_blank" rel="noopener" style="color: #a78bfa;">${esc(r.anuncio.titulo || 'anúncio')}</a>${r.anuncio.preco ? ' · ' + esc(r.anuncio.preco) : ''}</div>`
                : '';
            return `
            <div style="background: #1c1e21; border: 1px solid #3e4042; border-radius: 6px; padding: 6px 8px;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                    <span style="color: #8a8d91; font-size: 10px;">${esc(formatarDataVeredito(r.salvoEm))}</span>
                    <span style="display: flex; gap: 4px;">
                        <button type="button" class="compra-veredito-editar" data-id="${esc(r.id)}" title="Editar este veredito" style="background: none; border: 1px solid #7c3aed; color: #c4b5fd; font-size: 10px; font-weight: bold; cursor: pointer; padding: 2px 7px; border-radius: 6px;">Editar</button>
                        <button type="button" class="compra-veredito-excluir" data-id="${esc(r.id)}" title="Excluir este veredito" style="background: none; border: 1px solid #b71c1c; color: #ff6b6b; font-size: 10px; font-weight: bold; cursor: pointer; padding: 2px 7px; border-radius: 6px;">Excluir</button>
                    </span>
                </div>
                ${titulo}
                ${linhas.join('')}
                ${obs}
                ${ref}
            </div>`;
        }).join('');
        caixa.innerHTML = `
            <div class="compra-historico-caixa" style="background: #242526; border: 1px solid #3e4042; border-radius: 8px; padding: 8px; display: flex; flex-direction: column; gap: 6px;">
                <button type="button" id="compra-historico-toggle" aria-expanded="${aberto ? 'true' : 'false'}"
                    style="background: none; border: none; color: #e4e6eb; font-size: 11px; text-align: left; cursor: pointer; padding: 0; line-height: 1.4;">
                    🗂 <b>${registros.length} veredito(s) salvo(s)</b> de ${esc(modelo)} · último ${esc(formatarDataVeredito(ultimo.salvoEm))}: ${esc(resumoUltimo)} <span style="color: #a78bfa;">${aberto ? '▴' : '▾'}</span>
                </button>
                ${itens}
                ${aberto ? '<button type="button" id="compra-historico-limpar" style="align-self: flex-end; background: none; border: 1px solid #b71c1c; color: #ff6b6b; font-size: 10px; padding: 3px 8px; border-radius: 6px; cursor: pointer;">Limpar histórico do modelo</button>' : ''}
            </div>`;
        caixa.querySelector('#compra-historico-toggle').addEventListener('click', (e) => {
            e.stopPropagation();
            COMPRA.historicoModelo = modelo;
            COMPRA.historicoAberto = !COMPRA.historicoAberto;
            renderizarHistoricoCompra();
        });
        caixa.querySelectorAll('.compra-veredito-editar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                executarModulo('painelCompra', 'painel de compra', () => editarVereditoAparelho(modelo, btn.dataset.id));
            });
        });
        caixa.querySelectorAll('.compra-veredito-excluir').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                executarModulo('painelCompra', 'painel de compra', () => excluirVereditoAparelho(modelo, btn.dataset.id));
            });
        });
        const btnLimpar = caixa.querySelector('#compra-historico-limpar');
        if (btnLimpar) btnLimpar.addEventListener('click', (e) => {
            e.stopPropagation();
            executarModulo('painelCompra', 'painel de compra', () => limparVereditosModelo(modelo));
        });
    }

    function renderizarPainelCompra() {
        // Campo de busca acompanha o estado (a 1ª sincronização pode
        // rodar antes do painel existir); sem roubar foco de quem digita.
        const inputBusca = document.getElementById('compra-busca');
        if (inputBusca && document.activeElement !== inputBusca &&
            inputBusca.value !== COMPRA.buscaTexto) {
            inputBusca.value = COMPRA.buscaTexto;
        }
        renderizarStatusCompra();
        renderizarCardCompra();
        renderizarHistoricoCompra();
        // Não reconstrói a calculadora enquanto ele digita nela (chegada
        // de dados em segundo plano não pode roubar foco/cursor).
        const calc = document.getElementById('compra-calc');
        const ativo = document.activeElement;
        if (!(calc && ativo && calc.contains(ativo) && /^(INPUT|TEXTAREA|SELECT)$/.test(ativo.tagName))) {
            renderizarCalcCompra();
        } else {
            atualizarResultadoCompra();
        }
    }

    // Colado à direita do Helper (gap 8px, mesma altura). Sem espaço à
    // direita, encosta à esquerda; em tela estreita sobrepõe a página
    // alinhado à direita do Helper, sem empurrá-lo. Helper minimizado
    // ou escondido recolhe o painel; reabrir restaura pelo estado.
    function posicionarPainelCompra() {
        const painel = document.getElementById('painel-compra-mp');
        const janela = document.getElementById('janela-flutuante-mp');
        if (!painel) return;
        if (!COMPRA.aberto || !janela || janela.style.display === 'none' ||
            janela.getAttribute('data-minimizado') === 'true') {
            painel.style.display = 'none';
            return;
        }
        const rect = janela.getBoundingClientRect();
        const largura = Math.min(PAINEL_COMPRA_LARGURA, Math.max(240, window.innerWidth - 16));
        const gap = 8;
        let left;
        if (rect.right + gap + largura <= window.innerWidth - 4) {
            left = rect.right + gap;
        } else if (rect.left - gap - largura >= 4) {
            left = rect.left - gap - largura;
        } else {
            left = Math.max(8, Math.min(rect.right - largura, window.innerWidth - largura - 8));
        }
        const top = Math.max(8, Math.min(rect.top, Math.max(8, window.innerHeight - 120)));
        const altura = Math.max(240, Math.min(rect.height, window.innerHeight - top - 8));
        const aplicar = (prop, valor) => { if (painel.style[prop] !== valor) painel.style[prop] = valor; };
        aplicar('width', largura + 'px');
        aplicar('left', left + 'px');
        aplicar('top', top + 'px');
        aplicar('height', altura + 'px');
        aplicar('display', 'flex');
    }

    function atualizarBotaoCompra() {
        const btn = document.getElementById('btn-painel-compra');
        if (!btn) return;
        btn.setAttribute('aria-expanded', COMPRA.aberto ? 'true' : 'false');
        btn.style.background = COMPRA.aberto ? '#7c3aed' : '#3a3b3c';
        btn.style.color = COMPRA.aberto ? '#fff' : '#e4e6eb';
    }

    function alternarPainelCompra(abrir) {
        COMPRA.aberto = abrir !== undefined ? !!abrir : !COMPRA.aberto;
        try { GM_setValue(CHAVE_PAINEL_COMPRA_ABERTO, COMPRA.aberto); } catch (e) { /* estado é acessório */ }
        atualizarBotaoCompra();
        if (COMPRA.aberto) {
            garantirPainelCompra();
            sincronizarCompraComItemAberto();
            renderizarPainelCompra();
            posicionarPainelCompra();
            carregarDadosCompra(false);
            try { sincronizarMotor('abertura'); } catch (e) { /* acessório */ }
            posicionarPainelCompra();
        } else {
            esconderResultadosCompra();
            posicionarPainelCompra();
        }
    }

    // Liga o botão do cabeçalho e restaura o estado lembrado. Chamado na
    // criação da janela; painel já existente (janela recriada) é reusado.
    function inicializarPainelCompra() {
        const btn = document.getElementById('btn-painel-compra');
        if (btn) {
            btn.onclick = () => executarModulo('painelCompra', 'painel de compra', () => alternarPainelCompra());
        }
        COMPRA.aberto = GM_getValue(CHAVE_PAINEL_COMPRA_ABERTO, false) === true;
        atualizarBotaoCompra();
        if (COMPRA.aberto) {
            garantirPainelCompra();
            sincronizarCompraComItemAberto();
            renderizarPainelCompra();
            posicionarPainelCompra();
            carregarDadosCompra(false);
            try { sincronizarMotor('abertura'); } catch (e) { /* acessório */ }
            posicionarPainelCompra();
        } else {
            posicionarPainelCompra();
        }
    }

    function renderizarAbaAberto(conteudo) {
        const urlAberto = extrairUrlAberto();
        const log = GM_getValue(CHAVE_ULTIMO_LOG_ABERTO, null);

        const htmlLog = log ? `
            <div title="Última atualização do anúncio aberto" style="font-size: 10px; color: #8a8d91; padding: 0 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">📊 ${log.dataHora} · ${log.excluidos ? 'Excluído/Pausado' : (log.vendidos ? 'Vendido' : 'Ativo')} · preço alterado: ${log.alteradosPreco}</div>
        ` : '';

        if (!urlAberto) {
            conteudo.innerHTML = `
                <button id="btn-update-sub-aberto" style="width: 100%; background: #7c3aed; color: #fff; border: none; padding: 6px; font-size: 11px; font-weight: bold; border-radius: 4px; cursor: pointer; margin-bottom: 4px;" disabled>🔄 Atualizar Anúncio Aberto</button>
                ${htmlLog}
                <p style="text-align: center; color: #b0b3b8; font-size: 12px; margin-top: 15px;">Nenhum anúncio aberto no momento.</p>
            `;
            const btnUp = document.getElementById('btn-update-sub-aberto');
            if (btnUp) btnUp.onclick = atualizarSubListaAberto;
            return;
        }

        const raizViva = selecionarRaizAnuncio(document);
        const dadosH1 = extrairDadosPorH1(raizViva);
        const precoAtualPagina = extrairPrecoAssertivoDoc(document, '', true);
        const tituloAtualPagina = dadosH1 ? dadosH1.titulo : '';
        const locAtualPagina = extrairLocalizacaoRegex(raizViva.innerText || '');
        const imgAtualPagina = imagemAoVivo();
        const estaVendidoAberto = detectarVendidoAoVivo();
        const dadosVendedorVivo = extrairDadosVendedorAoVivo();

        const notas = obterNotas();
        const ocultos = obterOcultos();
        const itemNota = notas[urlAberto];
        const itemOculto = ocultos[urlAberto];
        const statusAberto = itemNota ? statusCasaDe(itemNota) : null;
        const itemGelado = statusAberto === 'gelada' ? itemNota : null;
        const itemContato = statusAberto === 'contato' ? itemNota : null;
        const itemAtual = itemNota || itemOculto || {
            titulo: tituloAtualPagina || 'Anúncio Aberto', preco: precoAtualPagina, localizacao: locAtualPagina,
            imagem: imgAtualPagina, texto: '', comentario: '', statusPreco: 'igual', historico: [],
            query: obterQueryAtualDaUrl(), vendido: false, vendedor: dadosVendedorVivo
        };

        if (!itemAtual.historico) itemAtual.historico = [];
        if (tituloAtualPagina && (!itemAtual.titulo || /^Anúncio (sem título|Marketplace)/.test(itemAtual.titulo))) {
            itemAtual.titulo = tituloAtualPagina;
        }
        if (locAtualPagina && !itemAtual.localizacao) itemAtual.localizacao = locAtualPagina;
        if (imgAtualPagina && (!itemAtual.imagem || urlImagemExpirada(itemAtual.imagem))) itemAtual.imagem = imgAtualPagina;
        if (dadosVendedorVivo) itemAtual.vendedor = dadosVendedorVivo;

        if (estaVendidoAberto && !itemAtual.indisponivel) {
            itemAtual.indisponivel = true;
            itemAtual.vendido = true;
            itemAtual.historico.push(`[${dataFormatada()}] Marcado como VENDIDO`);
        }

        if (precoAtualPagina && itemAtual.preco !== precoAtualPagina && !precoSuspeito(itemAtual.preco, precoAtualPagina)) {
            const valAnt = parseValorBR(itemAtual.preco);
            const valNovo = parseValorBR(precoAtualPagina);
            if (valAnt && valNovo) {
                itemAtual.statusPreco = valNovo > valAnt ? 'subiu' : (valNovo < valAnt ? 'baixou' : 'igual');
            }
            const precoAntigo = itemAtual.preco;
            itemAtual.preco = precoAtualPagina;
            if (precoAntigo) itemAtual.historico.push(`[${dataFormatada()}] Preço atualizado: ${precoAntigo} ➔ ${precoAtualPagina}`);
        }

        if (itemNota) {
            salvarNota(urlAberto, itemNota.texto, itemAtual);
        } else if (itemOculto) {
            salvarOculto(urlAberto, itemAtual);
        }
        if (!itemGelado) garantirImagemCache(urlAberto, itemAtual.imagem);
        const comentario = formatarObservacaoExibicao(melhorObservacao([itemNota, itemOculto]).texto || observacaoExistente(urlAberto).texto);

        let histHtml = '';
        if (itemAtual.historico.length > 0) {
            histHtml = `
                <details style="margin-top: 6px; font-size: 10px; color: #b0b3b8;">
                    <summary style="cursor: pointer; color: #7c3aed; font-weight: bold;">📜 Histórico (${itemAtual.historico.length})</summary>
                    <div style="background: #1c1e21; border: 1px solid #3e4042; border-radius: 4px; padding: 6px; display: flex; flex-direction: column; gap: 3px; margin-top: 2px; max-height: 80px; overflow-y: auto;">
                        ${itemAtual.historico.map(h => `<span>${esc(h)}</span>`).join('')}
                    </div>
                </details>
            `;
        }

        const locAbertoHtml = itemAtual.localizacao ? `<div style="color: #b0b3b8; font-size: 11px;">📍 ${esc(itemAtual.localizacao)}</div>` : '';
        const vendedorAbertoHtml = itemAtual.vendedor ? `
            <div style="display: flex; align-items: center; gap: 6px; font-size: 11px; margin-top: 4px; background: #1c1e21; padding: 4px; border-radius: 4px;">
                ${itemAtual.vendedor.foto ? `<img src="${esc(itemAtual.vendedor.foto)}" style="width:20px;height:20px;border-radius:50%;object-fit:cover;">` : '👤'}
                <a href="${esc(itemAtual.vendedor.perfil)}" target="_blank" rel="noopener" style="color: #a78bfa; text-decoration: none; font-weight: bold;">${esc(itemAtual.vendedor.nome)}</a>
            </div>
        ` : '';

        const ehVendidoAberto = itemAtual.vendido === true || (itemAtual.historico && itemAtual.historico.some(h => h.includes('VENDIDO')));
        const statusTextoTag = ehVendidoAberto ? '[VENDIDO]' : '[EXCLUÍDO / INDISPONÍVEL]';
        const statusVendidoTag = itemAtual.indisponivel ? `<div style="color: ${ehVendidoAberto ? '#e53935' : '#ff9800'}; font-weight: bold; font-size: 11px;">${statusTextoTag}</div>` : '';

        conteudo.innerHTML = `
            <button id="btn-update-sub-aberto" style="width: 100%; background: #7c3aed; color: #fff; border: none; padding: 6px; font-size: 11px; font-weight: bold; border-radius: 4px; cursor: pointer; margin-bottom: 4px;" ${progressoLote.ativo ? 'disabled' : ''}>🔄 Atualizar Anúncio Aberto</button>
            ${htmlLog}
            <div style="background: #1c1e21; padding: 8px; border-radius: 6px; border: 1px solid #3e4042; display: flex; flex-direction: column; gap: 6px;">
                <div style="display: flex; gap: 8px; align-items: flex-start;">
                    ${htmlImagem(urlAberto, itemAtual, 50)}
                    <div style="overflow: hidden; flex-grow: 1;">
                        ${statusVendidoTag}
                        <label style="font-size: 10px; color: #b0b3b8; display: block;">Título:</label>
                        <input type="text" id="input-titulo-aberto" value="${esc(itemAtual.titulo || 'Anúncio Aberto')}" style="width: 100%; background: #242526; border: 1px solid #3e4042; border-radius: 3px; color: #fff; font-size: 12px; font-weight: bold; padding: 2px 4px; outline: none; box-sizing: border-box; margin-bottom: 2px;">
                        <div style="color: #31a24c; font-weight: bold; font-size: 12px;">${esc(formatarETratarPreco(itemAtual.preco))}</div>
                        ${locAbertoHtml}
                        ${vendedorAbertoHtml}
                    </div>
                </div>
                <div>
                    <label style="font-size: 11px; font-weight: bold; display: block; margin-bottom: 2px;">📝 Observações:</label>
                    <textarea id="input-anotacao-aberto" placeholder="Escreva observações..." style="width: 100%; height: 108px; background: #242526; border: 1px solid #3e4042; border-radius: 4px; color: #fff; padding: 6px; font-size: 12px; line-height: 1.45; resize: none; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; box-sizing: border-box; outline: none;"></textarea>
                </div>
                ${histHtml}
                ${itemGelado ? `<div style="color: #7dd3fc; font-weight: bold; font-size: 11px;">🧊 Status gelada${itemGelado.statusEm ? ' · desde ' + esc(dataCurtaStatus(itemGelado.statusEm)) : ''}${itemGelado.geladoMotivo ? ' · ' + esc(itemGelado.geladoMotivo) : ''}${itemGelado.denunciadoEm ? ' · 🚩 denunciado ' + esc(dataCurtaStatus(itemGelado.denunciadoEm)) : ''}</div>` : ''}
                ${itemContato ? `<div style="color: #25D366; font-weight: bold; font-size: 11px;">💬 Em contato — esperando resposta${itemContato.statusEm ? ' · desde ' + esc(dataCurtaStatus(itemContato.statusEm)) : ''}</div>` : ''}
                <div style="display: flex; gap: 6px;">
                    <button id="btn-salvar-aberto" style="flex: 1; background: #7c3aed; color: #fff; border: none; padding: 6px; font-weight: bold; border-radius: 4px; cursor: pointer; font-size: 11px;">Salvar Interesse</button>
                    <button id="btn-contato-aberto" title="${itemContato ? 'Voltar pra Interesse' : 'Status em contato (esperando resposta)'}" style="background: #128C7E; color: #fff; border: none; padding: 6px 10px; font-weight: bold; border-radius: 4px; cursor: pointer; font-size: 11px;">${itemContato ? '💬 Sair do contato' : '💬 Em contato'}</button>
                    <button id="btn-gelar-aberto" title="${itemGelado ? 'Voltar pra Interesse' : 'Status gelada (não responde / denunciado)'}" style="background: #0369a1; color: #fff; border: none; padding: 6px 10px; font-weight: bold; border-radius: 4px; cursor: pointer; font-size: 11px;">${itemGelado ? '🧊 Descongelar' : '🧊 Gelar'}</button>
                    <button id="btn-ocultar-aberto" style="background: #ff9800; color: #fff; border: none; padding: 6px 10px; font-weight: bold; border-radius: 4px; cursor: pointer; font-size: 11px;">✕ Ocultar</button>
                    <button id="btn-excluir-aberto" title="Excluir registro" style="background: #e53935; color: #fff; border: none; padding: 6px 10px; font-weight: bold; border-radius: 4px; cursor: pointer; font-size: 11px;">🗑️</button>
                </div>
            </div>
        `;

        const btnUpAberto = document.getElementById('btn-update-sub-aberto');
        if (btnUpAberto) btnUpAberto.onclick = atualizarSubListaAberto;


        const textarea = document.getElementById('input-anotacao-aberto');
        if (textarea) {
            textarea.value = comentario || '';
            ['keydown', 'keyup', 'keypress'].forEach(ev => textarea.addEventListener(ev, e => e.stopPropagation()));
        }

        const inputTitulo = document.getElementById('input-titulo-aberto');
        if (inputTitulo) {
            ['keydown', 'keyup', 'keypress'].forEach(ev => inputTitulo.addEventListener(ev, e => e.stopPropagation()));
            inputTitulo.addEventListener('input', () => {
                itemAtual.titulo = inputTitulo.value.trim() || 'Anúncio sem título';
            });
        }

        const btnSalvarAberto = document.getElementById('btn-salvar-aberto');
        if (btnSalvarAberto) {
            btnSalvarAberto.onclick = () => {
                const vazio = !textarea || !textarea.value.trim();
                executarModulo('painelCompra', 'painel de compra', () => {
                    sincronizarCompraComItemAberto();
                    atualizarResultadoCompra();
                });
                const modeloTitulo = (COMPRA.urlItem === urlAberto && compraCorrespondeAoItem())
                    ? modeloConfigCompra() : '';
                salvarNota(urlAberto, textarea ? textarea.value : '',
                    Object.assign({}, itemAtual, { tituloDoModelo: modeloTitulo }), { descongelar: true });
                if (modeloTitulo && inputTitulo) {
                    itemAtual.titulo = modeloTitulo;
                    inputTitulo.value = modeloTitulo;
                }
                if (vazio && textarea && AVALIACAO_ATUAL.url === urlAberto && AVALIACAO_ATUAL.texto) {
                    textarea.value = AVALIACAO_ATUAL.texto;
                    mostrarToast('Observação vazia preenchida com o veredito da avaliação.');
                } else {
                    mostrarToast('Anotação e título salvos com sucesso!');
                }
                processarAnuncios();
            };
        }

        const btnGelarAberto = document.getElementById('btn-gelar-aberto');
        if (btnGelarAberto) {
            btnGelarAberto.onclick = () => {
                if (itemGelado) {
                    descongelarAnuncio(urlAberto, 'interesse');
                    notificar(`↩️ Voltou pra Interesse: ${itemAtual.titulo || 'sem título'}`, 'sucesso');
                } else {
                    gelarAnuncio(urlAberto, { ...itemAtual,
                        comentario: (textarea && textarea.value.trim()) ? textarea.value : comentario });
                    notificar(`🧊 Status gelada: ${itemAtual.titulo || 'sem título'}`, 'sucesso');
                }
                processarAnuncios();
                redesenharAposGelada();
            };
        }

        const btnContatoAberto = document.getElementById('btn-contato-aberto');
        if (btnContatoAberto) {
            btnContatoAberto.onclick = () => {
                if (itemContato) {
                    sairEmContato(urlAberto, 'interesse');
                    notificar(`↩️ Voltou pra Interesse: ${itemAtual.titulo || 'sem título'}`, 'sucesso');
                } else {
                    moverParaEmContato(urlAberto, { ...itemAtual,
                        comentario: (textarea && textarea.value.trim()) ? textarea.value : comentario });
                    notificar(`💬 Em contato, esperando resposta: ${itemAtual.titulo || 'sem título'}`, 'sucesso');
                }
                processarAnuncios();
                redesenharAposEmContato();
            };
        }

        const btnOcultarAberto = document.getElementById('btn-ocultar-aberto');
        if (btnOcultarAberto) {
            btnOcultarAberto.onclick = () => {
                salvarOculto(urlAberto, { ...itemAtual, comentario }, { descongelar: true });
                notificar(`Anúncio ocultado: ${itemAtual.titulo || 'sem título'}`, 'sucesso');
                processarAnuncios();
                renderizarConteudoJanela();
            };
        }
        const btnExcluirAberto = document.getElementById('btn-excluir-aberto');
        if (btnExcluirAberto) {
            btnExcluirAberto.onclick = () => {
                if (!confirm(`Excluir o registro de "${itemAtual.titulo || 'Anúncio'}"?`)) return;
                excluirDeTodasListas(urlAberto);
                sincronizarBanco();
                notificar(`Registro excluído: ${itemAtual.titulo || 'sem título'}`, 'info');
                processarAnuncios();
                renderizarConteudoJanela();
            };
        }

        // Calculadora mora só no painel 📊 Compra (v0.57.19), mas o
        // estado dela acompanha o anúncio mesmo com o painel fechado:
        // Salvar Interesse com observação vazia preenche o veredito e o
        // título sai com o modelo definido na calculadora.
        executarModulo('painelCompra', 'painel de compra', () => {
            sincronizarCompraComItemAberto();
            atualizarResultadoCompra();
        });
    }

    // =====================================================================
    // PROCESSAMENTO PRINCIPAL DOS CARDS NA GRADE
    // =====================================================================

    // =====================================================================
    // RESULTADOS DISTANTES: ocultar a seção "um pouco mais distantes do
    // que você selecionou" e tudo abaixo dela (outros estados / longe).
    //
    // Correção v0.57.4 (pisca-e-volta): no DOM real o cabeçalho é um
    // <span> de texto, não h1-h4/[role=heading]; a busca principal
    // falhava, o fallback por texto só rodava 1x/10s e, nos ciclos em
    // throttle, "não achei" era tratado como "seção sumiu" e tudo era
    // restaurado — até o próximo fallback ocultar de novo.
    // Agora: (1) ausência momentânea NUNCA restaura; só restaura com
    // checkbox desligado ou troca de busca/URL; (2) ocultação por
    // atributo próprio + regra CSS !important injetada, então o
    // Facebook remover style inline no re-render não reexibe nada;
    // (3) cabeçalho já conhecido é reaproveitado sem varrer a página,
    // e se o nó for trocado/reciclado a rebusca é imediata.
    // =====================================================================
    const PADROES_CABECALHO_DISTANTE = [
        /resultados?[^.]{0,40}mais distantes/,
        /resultados?[^.]{0,40}distantes do que voce selecionou/,
        /um pouco mais distantes do que voce selecionou/,
        /results?[^.]{0,40}(a little )?(further|farther) away/,
        /listings?[^.]{0,40}(further|farther) away/
    ];
    let secaoDistanteAtiva = false;      // estado: seção detectada nesta busca
    let cabecalhoDistanteEl = null;      // elemento do texto do cabeçalho
    let involucroDistanteOculto = null;  // ancestral ocultado (só o título)
    let urlSecaoDistante = null;         // busca/URL em que a seção foi vista

    function garantirCssDistantes() {
        if (document.getElementById('tm-helper-distantes-css')) return;
        const style = document.createElement('style');
        style.id = 'tm-helper-distantes-css';
        style.textContent =
            '[data-tm-distante-oculto="true"],[data-tm-distante-card="true"]{' +
            'display:none !important;width:0 !important;height:0 !important;' +
            'min-width:0 !important;min-height:0 !important;max-width:0 !important;' +
            'max-height:0 !important;margin:0 !important;padding:0 !important;' +
            'flex-basis:0 !important;overflow:hidden !important;visibility:hidden !important}';
        (document.head || document.documentElement).appendChild(style);
    }

    function restaurarSecaoDistante() {
        document.querySelectorAll('[data-tm-distante-oculto],[data-tm-distante-card]')
            .forEach(el => {
                el.removeAttribute('data-tm-distante-oculto');
                el.removeAttribute('data-tm-distante-card');
                if (el.style) el.style.removeProperty('display');
            });
        secaoDistanteAtiva = false;
        cabecalhoDistanteEl = null;
        involucroDistanteOculto = null;
        urlSecaoDistante = null;
    }

    function buscarCabecalhoDistante(permitirFallback) {
        for (const el of document.querySelectorAll('h1, h2, h3, h4, [role="heading"]')) {
            if (el.closest('#janela-flutuante-mp, #painel-compra-mp')) continue;
            const texto = normalizeText((el.textContent || '').trim());
            if (!texto || texto.length > 120) continue;
            if (PADROES_CABECALHO_DISTANTE.some(re => re.test(texto))) {
                registrarAncora('distante', 'cabeçalho h1-h4/role=heading', 'ok');
                return el;
            }
        }
        if (!permitirFallback) return null;
        // Caminho normal confirmado no DOM real (XPath do Pedro): o
        // cabeçalho é um <span> de texto, não h1-h4 — não é degradação.
        for (const el of document.querySelectorAll('span, div')) {
            if (el.children.length > 0 || el.closest('#janela-flutuante-mp, #painel-compra-mp')) continue;
            const texto = normalizeText((el.textContent || '').trim());
            if (!texto || texto.length > 120) continue;
            if (PADROES_CABECALHO_DISTANTE.some(re => re.test(texto))) {
                registrarAncora('distante', 'texto âncora em span/div (caminho normal)', 'ok');
                return el;
            }
        }
        return null;
    }

    // Devolve o elemento do cabeçalho distante ou null. Cards depois
    // dele na ordem do documento são os distantes. Enquanto a seção
    // estiver ativa nesta busca, ausência momentânea mantém o estado
    // (e os cards já marcados continuam ocultos pelo CSS).
    function atualizarSecaoDistante() {
        return executarModulo('distantes', 'ocultar distantes', atualizarSecaoDistanteInterna, { fallback: cabecalhoDistanteEl });
    }
    function atualizarSecaoDistanteInterna() {
        const urlAtual = window.location.pathname + window.location.search;
        if (!obterOcultarDistantes()) {
            if (secaoDistanteAtiva) restaurarSecaoDistante();
            return null;
        }
        if (secaoDistanteAtiva && urlSecaoDistante !== urlAtual) {
            // Trocou de busca: estado antigo não vale pra página nova.
            restaurarSecaoDistante();
        }
        garantirCssDistantes();

        let achado = null;
        if (secaoDistanteAtiva && cabecalhoDistanteEl && document.contains(cabecalhoDistanteEl)) {
            achado = cabecalhoDistanteEl; // conhecido e vivo: sem varrer a página
        } else {
            // Sem seção ativa, fallback com throttle curto (1s) pra não
            // varrer span/div a cada ciclo; com seção ativa e nó trocado/
            // reciclado pelo Facebook, rebusca imediata sem throttle.
            const agora = Date.now();
            const podeFallback = secaoDistanteAtiva ||
                agora - (atualizarSecaoDistanteInterna.ultimoFallback || 0) > 1000;
            if (podeFallback) atualizarSecaoDistanteInterna.ultimoFallback = agora;
            achado = buscarCabecalhoDistante(podeFallback);
        }

        if (!achado) {
            if (secaoDistanteAtiva) {
                // Nó sumiu/reciclado e a rebusca ainda não achou: NÃO
                // restaurar. Cards marcados seguem ocultos pelo CSS e o
                // próximo ciclo tenta de novo.
                registrarAncora('distante', 'seção ativa, cabeçalho momentaneamente ausente (mantendo oculto)', 'ok');
                // null de propósito: compareDocumentPosition com nó fora
                // do documento marca tudo como "depois" e esconderia até
                // os locais. Quem mantém os distantes ocultos neste
                // intervalo é a marca data-tm-distante-card + CSS.
                return null;
            }
            registrarAncora('distante', 'seção distante não presente', 'ausente');
            return null;
        }

        if (!secaoDistanteAtiva || cabecalhoDistanteEl !== achado) {
            // Sobe até o invólucro que só contém o título (sem cards
            // dentro), pra não deixar faixa vazia nem esconder local.
            let alvo = achado;
            let pai = achado.parentElement;
            while (pai && pai !== document.body &&
                   normalizeText((pai.textContent || '').trim()) === normalizeText((achado.textContent || '').trim()) &&
                   !pai.querySelector('a[href*="/marketplace/item/"]')) {
                alvo = pai;
                pai = pai.parentElement;
            }
            if (involucroDistanteOculto && involucroDistanteOculto !== alvo &&
                document.contains(involucroDistanteOculto)) {
                involucroDistanteOculto.removeAttribute('data-tm-distante-oculto');
                involucroDistanteOculto.style.removeProperty('display');
            }
            involucroDistanteOculto = alvo;
            cabecalhoDistanteEl = achado;
            secaoDistanteAtiva = true;
            urlSecaoDistante = urlAtual;
        }
        // Reaplica a marca se o re-render do Facebook a removeu.
        if (involucroDistanteOculto.getAttribute('data-tm-distante-oculto') !== 'true') {
            involucroDistanteOculto.setAttribute('data-tm-distante-oculto', 'true');
        }
        if (involucroDistanteOculto.style.display !== 'none') {
            involucroDistanteOculto.style.setProperty('display', 'none', 'important');
        }
        return cabecalhoDistanteEl;
    }

    // v0.57.43: varredura da grade coalescida — rajada de ações/
    // mutações vira uma passada só ~80ms após a última chamada.
    // Quem precisa do efeito síncrono usa processarAnunciosAgora().
    let processarGradeTimer = null;
    function processarAnuncios() {
        clearTimeout(processarGradeTimer);
        processarGradeTimer = setTimeout(() => {
            processarGradeTimer = null;
            executarModulo('filtros', 'filtros/ocultar da grade', processarAnunciosInterna);
        }, 80);
    }
    function processarAnunciosAgora() {
        clearTimeout(processarGradeTimer); processarGradeTimer = null;
        return executarModulo('filtros', 'filtros/ocultar da grade', processarAnunciosInterna);
    }
    function processarAnunciosInterna() {
        if (!estaNoMarketplace()) return;

        const ocultos = obterOcultos();
        const notas = obterNotas();
        const gelados = obterGelados();
        const emContatoGrade = obterEmContato();
        const apenasInteresses = obterApenasInteresse();
        const modoGradeEspecifico = GM_getValue(CHAVE_MODO_GRADE_ESPECIFICO, null);

        const inputTermos = document.getElementById('input-termos-exclusao');
        const statusTermos = document.getElementById('status-filtro-termos');
        const termosPatrocinadoNat = ['patrocinado', 'sponsored', 'promovido'];
        const filtroAtivo = obterFiltroAtivo();
        const excludeTermsUser = !filtroAtivo ? [] : (inputTermos ? parseExcludeTerms(inputTermos.value) : parseExcludeTerms(obterTermosSalvos()));
        const excludeTerms = [...new Set([...excludeTermsUser, ...termosPatrocinadoNat])];
        let ocultosPorTermoCount = 0;
        const cabecalhoDistante = atualizarSecaoDistante();
        let distantesOcultadosCount = 0;
        const cardsDistantesContados = new Set();

        linksAnuncio(document).forEach(link => {
            // Nunca processar link da própria UI (janela + painel de
            // compra): ref. de veredito salvo não é card da grade.
            if (link.closest('#janela-flutuante-mp, #painel-compra-mp')) return;
            const urlCompleta = cleanAdUrl(link.href);
            const cardPai = obterContainerColuna(link);
            if (!cardPai) return;

            const estaNaListaOcultos = !!ocultos[urlCompleta];
            const estaNaGelada = !!gelados[urlCompleta];
            const estaEmContato = !!emContatoGrade[urlCompleta];
            const estaNaListaNotas = !!notas[urlCompleta];
            const textoCardNormalized = extrairTextoCompletoCard(cardPai);
            const possuiTermoProibido = excludeTerms.some(term => textoCardNormalized.includes(term));

            const ehDistante = (!!cabecalhoDistante && document.contains(cabecalhoDistante) &&
                !!(cabecalhoDistante.compareDocumentPosition(link) & Node.DOCUMENT_POSITION_FOLLOWING)) ||
                // Seção ativa mas cabeçalho momentaneamente ausente:
                // card já marcado distante continua distante.
                (secaoDistanteAtiva && cardPai.getAttribute('data-tm-distante-card') === 'true');
            if (ehDistante && !cardsDistantesContados.has(cardPai)) {
                cardsDistantesContados.add(cardPai);
                distantesOcultadosCount++;
            }

            let deveOcultar = false;

            if (modoGradeEspecifico === 'interesse') {
                // Casa na grade: interesse + contato visíveis, gelada some.
                deveOcultar = !estaNaListaNotas || estaNaGelada;
            } else if (modoGradeEspecifico === 'ocultos') {
                deveOcultar = !estaNaListaOcultos;
            } else {
                const escondePorNaoSerInteresse = apenasInteresses && !estaNaListaNotas;
                deveOcultar = estaNaListaOcultos || estaNaGelada || possuiTermoProibido || escondePorNaoSerInteresse;
                if (possuiTermoProibido && !estaNaListaOcultos) ocultosPorTermoCount++;
            }

            if (ehDistante) {
                deveOcultar = true;
                if (cardPai.getAttribute('data-tm-distante-card') !== 'true') {
                    cardPai.setAttribute('data-tm-distante-card', 'true');
                }
            } else if (cardPai.getAttribute('data-tm-distante-card') === 'true') {
                cardPai.removeAttribute('data-tm-distante-card');
            }

            if (deveOcultar) {
                colapsarCard(cardPai);
            } else if (cardPai.getAttribute('data-tm-oculto') === 'true') {
                restaurarCard(cardPai);
            }

            if (cardPai.getAttribute('data-tm-oculto') === 'true') return;

            // v0.57.9: card sem imagem continua processado (botões/notas);
            // antes o return aqui pulava o card inteiro.
            const img = imagemDoCard(link, cardPai);
            const imgContainer = (img && img.parentElement) || cardPai;

            if (img && estaNaListaNotas && !estaNaGelada) garantirImagemCache(urlCompleta, img.src);

            const coletarDados = () => {
                const t = cardPai.innerText || '';
                return {
                    titulo: extrairTituloRegex(link, img, t),
                    preco: extrairPrecoCard(cardPai, t),
                    localizacao: extrairLocalizacaoRegex(t),
                    imagem: img ? img.src : '',
                    query: obterQueryAtualDaUrl(),
                    vendedor: (urlCompleta === extrairUrlAberto()) ? extrairDadosVendedorAoVivo() : null
                };
            };

            const textoComentarioAtual = formatarObservacaoExibicao(melhorObservacao([notas[urlCompleta], ocultos[urlCompleta]]).texto);
            let overlay = imgContainer.querySelector('.hud-overlay-limpo');
            if (overlay && overlay.getAttribute('data-fbmh-url') !== urlCompleta) {
                overlay.remove();
                overlay = null;
            }

            if (!overlay) {
                imgContainer.style.position = 'relative';
                const novoOverlay = document.createElement('div');
                novoOverlay.className = 'hud-overlay-limpo';
                novoOverlay.setAttribute('data-fbmh-url', urlCompleta);
                Object.assign(novoOverlay.style, {
                    position: 'absolute', top: '0', left: '0', width: '100%', height: '100%',
                    zIndex: '10', pointerEvents: 'none', display: 'flex', flexDirection: 'column',
                    justifyContent: 'space-between', padding: '6px', boxSizing: 'border-box'
                });

                novoOverlay.innerHTML = `
                    <div style="display: flex; justify-content: flex-end; gap: 4px; width: 100%;">
                        <button class="btn-voltar-card" title="Voltar pra Interesse (status livre)" style="background: rgba(124,58,237,0.85); color: #fff; border: 1px solid rgba(255,255,255,0.3); border-radius: 50%; width: 30px; height: 30px; display: none; align-items: center; justify-content: center; cursor: pointer; font-size: 14px; pointer-events: auto;">↩️</button>
                        <button class="btn-contato-card" title="Status em contato (esperando resposta)" style="background: rgba(18,140,126,0.85); color: #fff; border: 1px solid rgba(255,255,255,0.3); border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 14px; pointer-events: auto;">💬</button>
                        <button class="btn-gelar-card" title="Status gelada (não responde / denunciado)" style="background: rgba(3,105,161,0.75); color: #fff; border: 1px solid rgba(255,255,255,0.3); border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 14px; pointer-events: auto;">🧊</button>
                        <button class="btn-ocultar-olho" title="Ocultar Anúncio" style="background: rgba(0,0,0,0.6); color: #fff; border: 1px solid rgba(255,255,255,0.3); border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 14px; pointer-events: auto;">✕</button>
                        <button class="btn-excluir-card" title="Excluir registro" style="background: rgba(229,57,53,0.75); color: #fff; border: 1px solid rgba(255,255,255,0.3); border-radius: 50%; width: 30px; height: 30px; display: none; align-items: center; justify-content: center; cursor: pointer; font-size: 14px; pointer-events: auto;">🗑️</button>
                    </div>
                    <div style="pointer-events: auto; width: 100%; display: flex; flex-direction: column; justify-content: flex-end; min-height: 0;">
                        <textarea class="input-comentario-hud" rows="1" placeholder="Anotar interesse..." style="width: 100%; background: rgba(0, 0, 0, 0.6); backdrop-filter: blur(4px); border: none; border-bottom: 2px solid #7c3aed; color: #ffffff; font-size: 11.5px; line-height: 1.45; padding: 4px 6px; outline: none; box-sizing: border-box; border-radius: 3px; resize: none; overflow-y: auto; max-height: 100%; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;">${esc(textoComentarioAtual || '')}</textarea>
                    </div>
                `;

                const travar = (e) => { e.preventDefault(); e.stopPropagation(); };
                const btnOlho = novoOverlay.querySelector('.btn-ocultar-olho');
                btnOlho.addEventListener('click', (e) => {
                    travar(e);
                    const dadosOculto = coletarDados();
                    salvarOculto(urlCompleta, dadosOculto, { descongelar: true });
                    notificar(`Anúncio ocultado: ${dadosOculto.titulo || 'sem título'}`, 'sucesso');
                    colapsarCard(cardPai);
                    atualizarContadoresSubAbas();
                });
                btnOlho.addEventListener('mousedown', travar);
                const btnGelarCard = novoOverlay.querySelector('.btn-gelar-card');
                btnGelarCard.addEventListener('click', (e) => {
                    travar(e);
                    const dadosGelado = coletarDados();
                    const existente = obterNotas()[urlCompleta] || obterOcultos()[urlCompleta] || {};
                    gelarAnuncio(urlCompleta, { ...existente, ...dadosGelado,
                        comentario: existente.comentario !== undefined ? existente.comentario : (existente.texto || '') });
                    notificar(`🧊 Status gelada: ${dadosGelado.titulo || 'sem título'}`, 'sucesso');
                    colapsarCard(cardPai);
                    redesenharAposGelada();
                });
                btnGelarCard.addEventListener('mousedown', travar);
                const btnContatoCard = novoOverlay.querySelector('.btn-contato-card');
                btnContatoCard.addEventListener('click', (e) => {
                    travar(e);
                    const dadosContato = coletarDados();
                    const existente = obterNotas()[urlCompleta] || obterOcultos()[urlCompleta] || {};
                    moverParaEmContato(urlCompleta, { ...existente, ...dadosContato,
                        comentario: existente.comentario !== undefined ? existente.comentario : (existente.texto || '') });
                    notificar(`💬 Em contato, esperando resposta: ${dadosContato.titulo || 'sem título'}`, 'sucesso');
                    redesenharAposEmContato();
                    processarAnuncios();
                });
                btnContatoCard.addEventListener('mousedown', travar);
                const btnVoltarCard = novoOverlay.querySelector('.btn-voltar-card');
                btnVoltarCard.addEventListener('click', (e) => {
                    travar(e);
                    const existente = obterNotas()[urlCompleta] || {};
                    mudarStatusCasa(urlCompleta, 'interesse', { ...existente });
                    notificar(`↩️ Voltou pra Interesse: ${existente.titulo || 'sem título'}`, 'sucesso');
                    redesenharAposEmContato();
                    processarAnuncios();
                });
                btnVoltarCard.addEventListener('mousedown', travar);
                const btnExcluirCard = novoOverlay.querySelector('.btn-excluir-card');
                btnExcluirCard.addEventListener('click', (e) => {
                    travar(e);
                    const existente = obterNotas()[urlCompleta] || obterOcultos()[urlCompleta] || {};
                    if (!confirm(`Excluir o registro de "${existente.titulo || 'Anúncio'}"?`)) return;
                    excluirDeTodasListas(urlCompleta);
                    sincronizarBanco();
                    notificar(`Registro excluído: ${existente.titulo || 'sem título'}`, 'info');
                    redesenharAposGelada();
                    processarAnuncios();
                });
                btnExcluirCard.addEventListener('mousedown', travar);

                const inputNota = novoOverlay.querySelector('.input-comentario-hud');
                // v0.57.13: camada transparente ancorada embaixo da imagem,
                // cresce pra cima conforme as linhas da anotação, limitada
                // à altura da imagem do card (rolagem interna se passar).
                const ajustarAlturaNota = () => {
                    // v0.57.47: mede o container ATUAL do overlay (o card
                    // pode ter sido reciclado/re-renderizado ao voltar do
                    // anúncio aberto) e nunca colapsa abaixo do conteúdo
                    // quando a imagem ainda não assentou (altura ~0).
                    const containerAtual = novoOverlay.parentElement || imgContainer;
                    inputNota.style.height = 'auto';
                    const conteudo = Math.max(24, inputNota.scrollHeight);
                    const alturaContainer = containerAtual.clientHeight || 0;
                    const limite = alturaContainer > 96
                        ? Math.max(24, alturaContainer - 48)
                        : Math.max(conteudo, 24);
                    inputNota.style.height = Math.min(conteudo, Math.max(limite, 24)) + 'px';
                };
                novoOverlay._ajustarAlturaNota = ajustarAlturaNota;
                requestAnimationFrame(ajustarAlturaNota);
                inputNota.addEventListener('input', ajustarAlturaNota);
                inputNota.addEventListener('click', travar);
                inputNota.addEventListener('mousedown', (e) => e.stopPropagation());
                ['keydown', 'keyup', 'keypress'].forEach(ev => inputNota.addEventListener(ev, e => e.stopPropagation()));
                inputNota.addEventListener('input', (e) => {
                    e.stopPropagation();
                    salvarNotaDebounced(urlCompleta, () => inputNota.value, coletarDados, 350,
                        { explicita: true, apagarObservacao: !inputNota.value.trim() });
                });

                imgContainer.appendChild(novoOverlay);
            }
            // Selo/borda verde de em contato, atualizado a cada
            // processamento (mover pra lista reflete na hora).
            {
                const ov = imgContainer.querySelector('.hud-overlay-limpo');
                if (ov) {
                    let selo = ov.querySelector('.selo-em-contato');
                    if (estaEmContato && !selo) {
                        selo = document.createElement('div');
                        selo.className = 'selo-em-contato';
                        selo.textContent = '💬 EM CONTATO';
                        selo.style.cssText = 'position: absolute; top: 6px; left: 6px; background: #128C7E; color: #fff; font-size: 10px; font-weight: bold; padding: 2px 6px; border-radius: 3px; pointer-events: none;';
                        ov.appendChild(selo);
                    } else if (!estaEmContato && selo) {
                        selo.remove();
                    }
                }
                cardPai.style.outline = estaEmContato ? '2px solid #25D366' : '';
                cardPai.style.outlineOffset = estaEmContato ? '-2px' : '';
                const btnVoltar = ov.querySelector('.btn-voltar-card');
                if (btnVoltar) btnVoltar.style.display = estaEmContato ? 'flex' : 'none';
                const btnExcluir = ov.querySelector('.btn-excluir-card');
                if (btnExcluir) btnExcluir.style.display = (estaNaListaNotas || estaNaListaOcultos) ? 'flex' : 'none';
            }
            if (overlay) {
                const inputHud = overlay.querySelector('.input-comentario-hud');
                if (overlay.parentElement !== imgContainer) {
                    imgContainer.style.position = 'relative';
                    imgContainer.appendChild(overlay);
                }
                if (inputHud && document.activeElement !== inputHud && inputHud.value !== (textoComentarioAtual || '')) {
                    inputHud.value = textoComentarioAtual || '';
                }
                // v0.57.47: reajusta SEMPRE (mesmo com o texto igual):
                // voltar do anúncio aberto re-renderiza o card e a
                // altura antiga ficava colapsada até recarregar.
                if (overlay._ajustarAlturaNota) overlay._ajustarAlturaNota();
            }
        });

        if (statusTermos) {
            const base = filtroAtivo ? `${ocultosPorTermoCount} item(ns) ocultado(s) por termo/patrocínio` : 'Filtro desativado';
            statusTermos.innerText = distantesOcultadosCount > 0
                ? `${base} · ${distantesOcultadosCount} distante(s) ocultado(s)`
                : base;
        }
    }

    // =====================================================================
    // LOOP PRINCIPAL
    // =====================================================================
    let ultimoPath = window.location.pathname;
    // v0.57.47: anúncio recém-aberto puxa o Helper pra aba Item: Aberto.
    // Só na TROCA de anúncio (url nova): se o Pedro voltar pra Listas/
    // Filtros com o mesmo anúncio aberto, o tick não arrasta ele de volta.
    let ultimaUrlAbertaAutoAba = undefined;

    function tick() {
        const janelaExistente = document.getElementById('janela-flutuante-mp');
        if (!estaNoMarketplace()) {
            if (janelaExistente) janelaExistente.style.display = 'none';
            try { posicionarPainelCompra(); } catch (e) { /* painel recolhe junto */ }
            return;
        }

        try { limparDuplicatasListas(); } catch (e) { /* limpeza nunca trava a abertura */ }
        executarModulo('painel', 'painel flutuante', criarJanelaFlutuante, { limiteErros: Infinity });
        const janela = document.getElementById('janela-flutuante-mp');
        if (janela && janela.style.display === 'none') janela.style.display = 'flex';

        const urlAbertaAgora = extrairUrlAberto();
        if (urlAbertaAgora !== ultimaUrlAbertaAutoAba) {
            const anuncioNovo = !!urlAbertaAgora;
            ultimaUrlAbertaAutoAba = urlAbertaAgora;
            const ativo = document.activeElement;
            const digitandoNoHelper = janela && ativo && janela.contains(ativo) &&
                /^(INPUT|TEXTAREA|SELECT)$/.test(ativo.tagName);
            if (anuncioNovo && janela && !digitandoNoHelper &&
                janela.getAttribute('data-aba-principal') !== 'item') {
                alternarAbaPrincipal('item');
            }
        }
        if (window.location.pathname !== ultimoPath) {
            ultimoPath = window.location.pathname;
            const abaPrin = janela && janela.getAttribute('data-aba-principal');
            if (abaPrin === 'item' || window.location.pathname.includes('/item/')) {
                setTimeout(renderizarSePossivel, 1200);
            }
        }
        processarAnuncios();
        // Intenção do botão "Abrir busca e coletar": cobre navegação SPA do
        // Facebook, em que o script não recarrega ao trocar de página.
        executarModulo('coleta', 'coleta de vendidos', () => { verificarIntencaoColeta(); verificarFilaColeta(); });
        // Painel de compra aberto: acompanha troca de anúncio (pré-
        // preenchimento) e posição/tamanho do Helper.
        executarModulo('painelCompra', 'painel de compra', () => {
            if (!COMPRA.aberto) return;
            sincronizarCompraComItemAberto();
            // Token configurado com o painel já aberto: carrega sem
            // precisar fechar/abrir nem clicar em Atualizar.
            if (COMPRA.erroDados.startsWith('Sem token') &&
                obterConfigSync() && obterConfigSync().token) {
                carregarDadosCompra(false);
            }
            posicionarPainelCompra();
        });
        atualizarIndicadorSaude();
    }

    let tickAgendado = false;
    function agendarTick() {
        if (tickAgendado) return;
        tickAgendado = true;
        setTimeout(() => {
            tickAgendado = false;
            tick();
        }, 250);
    }

    new MutationObserver((mutacoes) => {
        const janela = document.getElementById('janela-flutuante-mp');
        const painelCompra = document.getElementById('painel-compra-mp');
        if (janela && mutacoes.every(m => janela.contains(m.target) ||
            (painelCompra && painelCompra.contains(m.target)))) return;
        agendarTick();
    }).observe(document.body, {
        childList: true, subtree: true,
        // Se o re-render arrancar nossas marcas de ocultação, reaplica
        // no ciclo seguinte (debounce de 250ms) em vez de esperar o tick.
        attributes: true, attributeOldValue: true,
        attributeFilter: ['data-tm-distante-oculto', 'data-tm-distante-card', 'data-tm-oculto']
    });

    // v0.57.41: migração automática das listas legadas pra status na
    // casa, ao abrir (idempotente; o tick/sincronizarBanco repetem).
    try { migrarStatusCasa(); } catch (e) { /* abertura nunca trava */ }
    setInterval(tick, 3000);
    tick();

    // Intenção registrada pelo botão "Abrir busca e coletar vendidos":
    // consome e inicia a coleta rolando, sem depender do checkbox abaixo.
    verificarIntencaoColeta();
    verificarFilaColeta();

    // Coleta automática (desligada por padrão): ao cair na busca de vendidos
    // manualmente (URL colada/favorito), inicia uma vez por URL nesta sessão.
    // Parar continua manual. Com fila de termos ativa, quem manda é a fila.
    if (!obterFilaColeta() && GM_getValue('fb_mp_coleta_automatica_v1', false) && paginaEhBuscaVendidos() && paginaEhBuscaMarketplace()) {
        const chaveSessao = 'fb_mp_coleta_auto_' + window.location.href;
        if (!sessionStorage.getItem(chaveSessao)) {
            sessionStorage.setItem(chaveSessao, '1');
            setTimeout(() => { if (!coletaVendidos.rodando) alternarColetaVendidos(); }, 2500);
        }
    }

    if (typeof GM_registerMenuCommand === 'function') {
        GM_registerMenuCommand('⬇ Exportar banco de dados completo', exportarBancoCompleto);
        GM_registerMenuCommand('☁️ Sincronizar salvos agora', () => sincronizarSalvosAgora('menu'));
        GM_registerMenuCommand('☁️ Configurar sincronização (token)', () => {
            if (configurarSyncSalvos()) enviarSyncSalvos('configuracao');
        });
        GM_registerMenuCommand('☁️ Ligar/desligar sincronização automática', alternarSyncAutomatico);
        GM_registerMenuCommand('📱 Mostrar QR do token (pro celular)', mostrarQrTokenSync);
        GM_registerMenuCommand('🧹 Limpar cache de miniaturas', () => {
            GM_setValue(CHAVE_IMAGENS, {});
            cacheImg = {};
            mostrarToast('Cache de miniaturas limpo.');
        });
    }

    // Biblioteca QR embutida (qrcode-generator 1.4.4, MIT, Kazuhiko Arase) — gera o QR do token localmente, sem rede.
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));

})();
