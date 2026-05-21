// ==========================================================================
// DATASETS: RADARES & ACIDENTES (DADOS DO CEARÁ)
// ==========================================================================

let RADARES = [
    {"id": "RAD-CE-001", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "localizacao": "Próximo ao Shopping Via Sul", "lat": -3.820017, "lng": -38.48056, "velocidade_limite": 60, "multas_anuais": 16151, "faturamento_estimado": 3149445, "classificacao": "Arrecadador", "descricao": "Instalado logo após a descida do viaduto em reta de fluxo livre de alta velocidade. Captura motoristas em velocidade de cruzeiro."},
    {"id": "RAD-CE-002", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "localizacao": "Cruzamento com Av. Oliveira Paiva", "lat": -3.813017, "lng": -38.48456, "velocidade_limite": 50, "multas_anuais": 22082, "faturamento_estimado": 4305990, "classificacao": "Salva-Vidas", "descricao": "Cruzamento congestionado com tráfego intenso de pedestres e conversões perigosas. Reduziu colisões laterais graves no local."},
    {"id": "RAD-CE-003", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "localizacao": "Próximo ao Campus do Pici (UFC)", "lat": -3.741566, "lng": -38.591478, "velocidade_limite": 50, "multas_anuais": 33345, "faturamento_estimado": 6502275, "classificacao": "Salva-Vidas", "descricao": "Zona de tráfego universitário intenso e travessia frequente de estudantes. Ponto crítico para redução de velocidade."},
    {"id": "RAD-CE-004", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "localizacao": "Cruzamento com Terminal Antônio Bezerra", "lat": -3.739066, "lng": -38.602978, "velocidade_limite": 50, "multas_anuais": 45607, "faturamento_estimado": 8893365, "classificacao": "Salva-Vidas", "descricao": "Ponto crítico de segurança devido ao tráfego pesado de ônibus e movimentação massiva de pedestres que acessam o terminal."},
    {"id": "RAD-CE-005", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "localizacao": "Próximo ao Marina Park", "lat": -3.718437, "lng": -38.536187, "velocidade_limite": 50, "multas_anuais": 16855, "faturamento_estimado": 3286725, "classificacao": "Arrecadador", "descricao": "Instalado em reta plana à beira-mar com poucas travessias. Faturamento elevado devido à tendência natural de aceleração dos veículos."},
    {"id": "RAD-CE-006", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "localizacao": "Cruzamento com Av. Pasteur", "lat": -3.708937, "lng": -38.560687, "velocidade_limite": 50, "multas_anuais": 25308, "faturamento_estimado": 4935060, "classificacao": "Salva-Vidas", "descricao": "Protege a travessia de ciclistas e moradores em cruzamento crítico de acesso aos bairros populares do entorno."},
    {"id": "RAD-CE-007", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "localizacao": "Cruzamento com Av. Domingos Olímpio", "lat": -3.731559, "lng": -38.523743, "velocidade_limite": 50, "multas_anuais": 30352, "faturamento_estimado": 5918640, "classificacao": "Misto", "descricao": "Controla velocidade e invasão de faixas em cruzamento arterial no centro da cidade, registrando sinistralidade moderada."},
    {"id": "RAD-CE-008", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "localizacao": "Próximo à descida do Viaduto da BR-116", "lat": -3.745059, "lng": -38.525243, "velocidade_limite": 60, "multas_anuais": 25766, "faturamento_estimado": 5024370, "classificacao": "Arrecadador", "descricao": "Ponto de transição rápida de fluxo da rodovia federal BR-116 para a avenida municipal, resultando em altos registros de infrações."},
    {"id": "RAD-CE-009", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "localizacao": "Próximo ao North Shopping", "lat": -3.732182, "lng": -38.548362, "velocidade_limite": 50, "multas_anuais": 35995, "faturamento_estimado": 7019025, "classificacao": "Misto", "descricao": "Avenida com corredor BRT. O radar fiscaliza limite de velocidade geral e invasões de faixas exclusivas em área comercial densa."},
    {"id": "RAD-CE-010", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "localizacao": "Cruzamento com Rua Padre Anchieta", "lat": -3.730182, "lng": -38.536362, "velocidade_limite": 50, "multas_anuais": 13679, "faturamento_estimado": 2667405, "classificacao": "Salva-Vidas", "descricao": "Localizado em trecho com escolas e templos religiosos. Baixo volume de autuações, mas alta eficácia na contenção de atropelamentos."},
    {"id": "RAD-CE-011", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "localizacao": "Próximo ao Terminal do Siqueira", "lat": -3.808049, "lng": -38.607464, "velocidade_limite": 50, "multas_anuais": 44172, "faturamento_estimado": 8613540, "classificacao": "Salva-Vidas", "descricao": "Área de extrema criticidade. Alto fluxo de ônibus, pedestres nas calçadas e mototaxistas. Proteção direta à integridade física."},
    {"id": "RAD-CE-012", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "localizacao": "Entroncamento com Av. Perimetral", "lat": -3.823549, "lng": -38.618464, "velocidade_limite": 50, "multas_anuais": 30085, "faturamento_estimado": 5866575, "classificacao": "Salva-Vidas", "descricao": "Interseção complexa com alto fluxo de caminhões e motos na periferia. Indispensável para prevenir colisões por conversões proibidas."},
    {"id": "RAD-CE-013", "cidade": "Fortaleza", "avenida": "BR-116", "localizacao": "Curva da Messejana - km 4", "lat": -3.868098, "lng": -38.487262, "velocidade_limite": 60, "multas_anuais": 55000, "faturamento_estimado": 10725000, "classificacao": "Salva-Vidas", "descricao": "Curva fechada em rodovia de tráfego intenso. Histórico de capotamentos graves de caminhões. Alta multa e alta redução de sinistros."},
    {"id": "RAD-CE-014", "cidade": "Fortaleza", "avenida": "BR-116", "localizacao": "Trecho Aeroporto - km 2", "lat": -3.838098, "lng": -38.504261, "velocidade_limite": 80, "multas_anuais": 40313, "faturamento_estimado": 7861035, "classificacao": "Arrecadador", "descricao": "Reta plana de fluxo rápido em rodovia federal. O radar atua no limite de 80km/h com baixíssima taxa de acidentes no entorno imediato."},
    {"id": "RAD-CE-025", "cidade": "Fortaleza", "avenida": "Av. Santos Dumont", "localizacao": "Cruzamento com Av. Virgílio Távora", "lat": -3.739655, "lng": -38.488089, "velocidade_limite": 50, "multas_anuais": 34293, "faturamento_estimado": 6687135, "classificacao": "Misto", "descricao": "Localizado no coração financeiro da cidade. Controla velocidade e travessia de pedestres em cruzamento de alto padrão."},
    {"id": "RAD-CE-026", "cidade": "Fortaleza", "avenida": "Av. Senador Carlos Jereissati", "localizacao": "Acesso ao Aeroporto Pinto Martins", "lat": -3.743696, "lng": -38.453722, "velocidade_limite": 60, "multas_anuais": 13802, "faturamento_estimado": 2691390, "classificacao": "Arrecadador", "descricao": "Instalado em via rápida de acesso ao terminal aeroportuário. Captura turistas e moradores distraídos a caminho do embarque."},
    {"id": "RAD-CE-027", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "localizacao": "Cruzamento com Av. Dom Manuel", "lat": -3.735068, "lng": -38.519542, "velocidade_limite": 50, "multas_anuais": 13591, "faturamento_estimado": 2650245, "classificacao": "Salva-Vidas", "descricao": "Ponto de passagem crítico com alto tráfego comercial e travessia urbana. Historicamente propenso a colisões entre automóveis e ônibus."},
    {"id": "RAD-CE-015", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero", "localizacao": "Próximo ao Cariri Shopping", "lat": -7.227294, "lng": -39.347666, "velocidade_limite": 60, "multas_anuais": 12224, "faturamento_estimado": 2383680, "classificacao": "Misto", "descricao": "Monitora principal artéria comercial do Cariri, garantindo velocidade segura em zona de alto tráfego de consumidores."},
    {"id": "RAD-CE-016", "cidade": "Juazeiro do Norte", "avenida": "Av. Leão Sampaio", "localizacao": "Divisa com Barbalha", "lat": -7.246064, "lng": -39.322259, "velocidade_limite": 60, "multas_anuais": 18816, "faturamento_estimado": 3669120, "classificacao": "Arrecadador", "descricao": "Reta longa de descida na rodovia de ligação intermunicipal. Alto volume de multas devido à declividade natural da via."},
    {"id": "RAD-CE-028", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "localizacao": "Próximo ao Novo Juazeiro", "lat": -7.228046, "lng": -39.30153, "velocidade_limite": 50, "multas_anuais": 20475, "faturamento_estimado": 3992625, "classificacao": "Misto", "descricao": "Avenida urbana residencial e universitária. Controla a velocidade de veículos de passeio e protege acessos locais."},
    {"id": "RAD-CE-029", "cidade": "Juazeiro do Norte", "avenida": "Av. Virgílio Távora", "localizacao": "Trecho de acesso ao Aeroporto Regional", "lat": -7.211643, "lng": -39.299435, "velocidade_limite": 60, "multas_anuais": 8899, "faturamento_estimado": 1735305, "classificacao": "Arrecadador", "descricao": "Instalado em trecho retilíneo de acesso rápido. Pouca sinistralidade no entorno, mas alta incidência de multas."},
    {"id": "RAD-CE-030", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "localizacao": "Cruzamento central", "lat": -7.206089, "lng": -39.317879, "velocidade_limite": 40, "multas_anuais": 9924, "faturamento_estimado": 1935180, "classificacao": "Salva-Vidas", "descricao": "Instalado em área comercial densa com alto fluxo de pedestres e romeiros. Essencial para a redução de atropelamentos no centro."},
    {"id": "RAD-CE-017", "cidade": "Sobral", "avenida": "Av. Dom José", "localizacao": "Centro de Sobral", "lat": -3.686417, "lng": -40.3461, "velocidade_limite": 50, "multas_anuais": 17215, "faturamento_estimado": 3356925, "classificacao": "Salva-Vidas", "descricao": "Instalado no centro de Sobral. Velocidade restrita devido à intensa circulação de pedestres, ciclistas e tráfego local."},
    {"id": "RAD-CE-018", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "localizacao": "Próximo à Fábrica Grendene", "lat": -3.705189, "lng": -40.337016, "velocidade_limite": 50, "multas_anuais": 14115, "faturamento_estimado": 2752425, "classificacao": "Misto", "descricao": "Ponto de alto tráfego nos turnos operários da fábrica. Controla velocidade e travessia massiva de trabalhadores."},
    {"id": "RAD-CE-031", "cidade": "Sobral", "avenida": "Av. John Sanford", "localizacao": "Próximo ao bairro Junco", "lat": -3.677302, "lng": -40.365704, "velocidade_limite": 50, "multas_anuais": 20644, "faturamento_estimado": 4025580, "classificacao": "Salva-Vidas", "descricao": "Protege pedestres e ciclistas em via que conecta bairros populosos de Sobral, com histórico expressivo de colisões."},
    {"id": "RAD-CE-032", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "localizacao": "Próximo ao Sobral Shopping", "lat": -3.666921, "lng": -40.369029, "velocidade_limite": 50, "multas_anuais": 22180, "faturamento_estimado": 4325100, "classificacao": "Misto", "descricao": "Controla velocidade em via de ligação de comércio nobre e polos de saúde da cidade."},
    {"id": "RAD-CE-033", "cidade": "Sobral", "avenida": "Av. Dr. Guarany", "localizacao": "Próximo ao Arco de Sobral", "lat": -3.685094, "lng": -40.343538, "velocidade_limite": 50, "multas_anuais": 16701, "faturamento_estimado": 3256695, "classificacao": "Arrecadador", "descricao": "Trecho de pista dupla com ampla visibilidade. Alta taxa de multas por limite excedido em descida reta suave."},
    {"id": "RAD-CE-019", "cidade": "Caucaia", "avenida": "Rodovia CE-085", "localizacao": "Trecho Km 5 - Caucaia", "lat": -3.648694, "lng": -38.810118, "velocidade_limite": 60, "multas_anuais": 29479, "faturamento_estimado": 5748405, "classificacao": "Arrecadador", "descricao": "Localizado logo após a saída de aclive/túnel em via rápida que liga à zona turística do Cumbuco. Alto índice de infrações de velocidade."},
    {"id": "RAD-CE-020", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "localizacao": "Centro de Caucaia", "lat": -3.732159, "lng": -38.65409, "velocidade_limite": 50, "multas_anuais": 22023, "faturamento_estimado": 4294485, "classificacao": "Salva-Vidas", "descricao": "Via de acesso central. Protege travessia de pedestres e comércio, com histórico expressivo de acidentes antes da instalação."},
    {"id": "RAD-CE-034", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "localizacao": "Km 10 - Tabapuá", "lat": -3.741085, "lng": -38.60167, "velocidade_limite": 60, "multas_anuais": 16251, "faturamento_estimado": 3168945, "classificacao": "Misto", "descricao": "Trecho rodoviário densamente povoado em Caucaia. Controla a velocidade no conflito de trânsito rodoviário e local."},
    {"id": "RAD-CE-035", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "localizacao": "Próximo à Praça da Câmara", "lat": -3.734378, "lng": -38.65936, "velocidade_limite": 50, "multas_anuais": 13787, "faturamento_estimado": 2688465, "classificacao": "Salva-Vidas", "descricao": "Posicionado em área governamental e escolar. Foco exclusivo na moderação de velocidade para a travessia de pedestres."},
    {"id": "RAD-CE-036", "cidade": "Caucaia", "avenida": "Av. Central", "localizacao": "Entrada de Icaraí", "lat": -3.684285, "lng": -38.653969, "velocidade_limite": 60, "multas_anuais": 18797, "faturamento_estimado": 3665415, "classificacao": "Arrecadador", "descricao": "Posicionado em reta de descida de acesso à praia. Aplica alto índice de penalidades nos períodos de fim de semana."},
    {"id": "RAD-CE-021", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch", "localizacao": "Próximo ao acesso da Ceasa", "lat": -3.840032, "lng": -38.583882, "velocidade_limite": 60, "multas_anuais": 34741, "faturamento_estimado": 6774495, "classificacao": "Arrecadador", "descricao": "Posicionado em reta rápida de forte tráfego de caminhões de carga e ônibus. Faturamento elevado em trecho plano."},
    {"id": "RAD-CE-022", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "localizacao": "Centro de Maracanaú", "lat": -3.852999, "lng": -38.643017, "velocidade_limite": 50, "multas_anuais": 6352, "faturamento_estimado": 1238640, "classificacao": "Misto", "descricao": "Controla velocidade em via coletora no centro, com histórico moderado de colisões laterais em cruzamentos menores."},
    {"id": "RAD-CE-037", "cidade": "Maracanaú", "avenida": "Av. IV", "localizacao": "Próximo ao Jereissati I", "lat": -3.877474, "lng": -38.622359, "velocidade_limite": 50, "multas_anuais": 15066, "faturamento_estimado": 2937870, "classificacao": "Salva-Vidas", "descricao": "Instalado em avenida de alta circulação de bicicletas e pedestres no principal conjunto habitacional da cidade."},
    {"id": "RAD-CE-038", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "localizacao": "Distrito Industrial I", "lat": -3.869967, "lng": -38.614658, "velocidade_limite": 60, "multas_anuais": 27858, "faturamento_estimado": 5432310, "classificacao": "Misto", "descricao": "Localizado em via com tráfego de carretas e maquinários pesados. Previne acidentes de proporções severas."},
    {"id": "RAD-CE-039", "cidade": "Maracanaú", "avenida": "Av. Dr. Almir Pinto", "localizacao": "Acesso a Maranguape", "lat": -3.858374, "lng": -38.654131, "velocidade_limite": 60, "multas_anuais": 13106, "faturamento_estimado": 2555670, "classificacao": "Arrecadador", "descricao": "Instalado em trecho plano de aceração que divide os municípios. Registra alto volume de excesso de velocidade."},
    {"id": "RAD-CE-023", "cidade": "Rodovias", "avenida": "Rodovia CE-040", "localizacao": "Trecho Km 22 - Aquiraz", "lat": -3.904194, "lng": -38.441097, "velocidade_limite": 80, "multas_anuais": 16964, "faturamento_estimado": 3307980, "classificacao": "Arrecadador", "descricao": "Instalado em reta longa de descida rodoviária em direção ao litoral leste. Pouco histórico de colisões, alta captação de excesso."},
    {"id": "RAD-CE-024", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "localizacao": "Trecho Km 40 - Horizonte", "lat": -4.077334, "lng": -38.499942, "velocidade_limite": 80, "multas_anuais": 55000, "faturamento_estimado": 10725000, "classificacao": "Salva-Vidas", "descricao": "Rodovia federal cortando perímetro urbano movimentado. Histórico crítico de atropelamentos severos de moradores locais."},
    {"id": "RAD-CE-040", "cidade": "Rodovias", "avenida": "Rodovia CE-040", "localizacao": "Trecho Km 15 - Eusébio", "lat": -3.824694, "lng": -38.498097, "velocidade_limite": 80, "multas_anuais": 27529, "faturamento_estimado": 5368155, "classificacao": "Arrecadador", "descricao": "Reta plana de rodovia com múltiplas faixas. Monitoramento estrito com baixo índice de sinistros graves reportados."},
    {"id": "RAD-CE-041", "cidade": "Rodovias", "avenida": "Rodovia CE-085", "localizacao": "Trecho Km 35 - São Gonçalo", "lat": -3.540215, "lng": -39.060552, "velocidade_limite": 80, "multas_anuais": 24146, "faturamento_estimado": 4708470, "classificacao": "Arrecadador", "descricao": "Trecho retilíneo de tráfego portuário e turístico (acesso a Jericoacoara/Pecém). Alto volume de autuações."},
    {"id": "RAD-CE-042", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "localizacao": "Trecho Km 25 - Croatá", "lat": -3.672261, "lng": -39.119674, "velocidade_limite": 80, "multas_anuais": 31095, "faturamento_estimado": 6063525, "classificacao": "Misto", "descricao": "Área de passagem urbana de pequeno distrito. Controla a velocidade em interseção de pedestres."},
    {"id": "RAD-CE-043", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "localizacao": "Trecho Km 18 - Pacatuba", "lat": -3.928412, "lng": -38.608301, "velocidade_limite": 60, "multas_anuais": 20501, "faturamento_estimado": 3997695, "classificacao": "Salva-Vidas", "descricao": "Controla velocidade em descida sinuosa de rodovia estadual com alto tráfego. Reduziu capotamentos no local."}
];

let ACIDENTES = [
    {"id": "AC-001", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.819485, "lng": -38.48086, "data": "2024-04-14"},
    {"id": "AC-002", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.819395, "lng": -38.48093, "data": "2024-02-02"},
    {"id": "AC-003", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.812825, "lng": -38.484677, "data": "2024-07-22"},
    {"id": "AC-004", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.812516, "lng": -38.484855, "data": "2025-08-26"},
    {"id": "AC-005", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.813631, "lng": -38.484202, "data": "2025-12-15"},
    {"id": "AC-006", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.813239, "lng": -38.484427, "data": "2024-04-14"},
    {"id": "AC-007", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.812906, "lng": -38.484611, "data": "2024-09-27"},
    {"id": "AC-008", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.812504, "lng": -38.484866, "data": "2024-03-21"},
    {"id": "AC-009", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.813606, "lng": -38.484226, "data": "2025-08-14"},
    {"id": "AC-010", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.813105, "lng": -38.484524, "data": "2024-03-22"},
    {"id": "AC-011", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.812409, "lng": -38.484916, "data": "2025-10-12"},
    {"id": "AC-012", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.812866, "lng": -38.484646, "data": "2025-12-19"},
    {"id": "AC-013", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.812552, "lng": -38.48484, "data": "2025-06-30"},
    {"id": "AC-014", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.812873, "lng": -38.484652, "data": "2024-08-12"},
    {"id": "AC-015", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.812417, "lng": -38.484898, "data": "2024-02-02"},
    {"id": "AC-016", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.812712, "lng": -38.484733, "data": "2024-11-18"},
    {"id": "AC-017", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.7415, "lng": -38.591819, "data": "2024-05-26"},
    {"id": "AC-018", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.741613, "lng": -38.591252, "data": "2025-08-21"},
    {"id": "AC-019", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.741662, "lng": -38.590999, "data": "2025-06-05"},
    {"id": "AC-020", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.741712, "lng": -38.590873, "data": "2025-10-04"},
    {"id": "AC-021", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.741679, "lng": -38.590923, "data": "2025-01-25"},
    {"id": "AC-022", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.741476, "lng": -38.591871, "data": "2024-01-12"},
    {"id": "AC-023", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.741542, "lng": -38.59161, "data": "2025-10-18"},
    {"id": "AC-024", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.741633, "lng": -38.591217, "data": "2024-09-26"},
    {"id": "AC-025", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.74142, "lng": -38.592092, "data": "2025-10-02"},
    {"id": "AC-026", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.741684, "lng": -38.590957, "data": "2025-01-17"},
    {"id": "AC-027", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.741479, "lng": -38.591931, "data": "2024-01-01"},
    {"id": "AC-028", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.741489, "lng": -38.591888, "data": "2024-11-10"},
    {"id": "AC-029", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.741606, "lng": -38.591251, "data": "2024-03-28"},
    {"id": "AC-030", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.741423, "lng": -38.592127, "data": "2024-05-08"},
    {"id": "AC-031", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.741646, "lng": -38.591075, "data": "2025-06-24"},
    {"id": "AC-032", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.741482, "lng": -38.591836, "data": "2025-12-07"},
    {"id": "AC-033", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.741626, "lng": -38.5912, "data": "2025-03-24"},
    {"id": "AC-034", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.739084, "lng": -38.602838, "data": "2024-01-22"},
    {"id": "AC-035", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.739022, "lng": -38.603199, "data": "2025-10-08"},
    {"id": "AC-036", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.739085, "lng": -38.602885, "data": "2024-03-13"},
    {"id": "AC-037", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.739113, "lng": -38.602721, "data": "2024-05-15"},
    {"id": "AC-038", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.73891, "lng": -38.603681, "data": "2025-04-29"},
    {"id": "AC-039", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.739016, "lng": -38.603165, "data": "2024-12-28"},
    {"id": "AC-040", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.739151, "lng": -38.602579, "data": "2024-03-03"},
    {"id": "AC-041", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.739125, "lng": -38.602681, "data": "2024-07-15"},
    {"id": "AC-042", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.739161, "lng": -38.602603, "data": "2025-04-18"},
    {"id": "AC-043", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.739233, "lng": -38.602247, "data": "2024-04-10"},
    {"id": "AC-044", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.739244, "lng": -38.602187, "data": "2024-08-30"},
    {"id": "AC-045", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.739166, "lng": -38.602573, "data": "2024-03-01"},
    {"id": "AC-046", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.73908, "lng": -38.602935, "data": "2024-10-19"},
    {"id": "AC-047", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.739238, "lng": -38.602218, "data": "2025-11-08"},
    {"id": "AC-048", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.739028, "lng": -38.603137, "data": "2025-08-16"},
    {"id": "AC-049", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.739051, "lng": -38.603067, "data": "2025-08-21"},
    {"id": "AC-050", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.739229, "lng": -38.602246, "data": "2025-06-04"},
    {"id": "AC-051", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.739113, "lng": -38.6028, "data": "2025-02-17"},
    {"id": "AC-052", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.739228, "lng": -38.602267, "data": "2024-02-10"},
    {"id": "AC-053", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.738977, "lng": -38.603335, "data": "2024-11-19"},
    {"id": "AC-054", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.739021, "lng": -38.60317, "data": "2024-09-28"},
    {"id": "AC-055", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.739182, "lng": -38.602433, "data": "2024-03-15"},
    {"id": "AC-056", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.738964, "lng": -38.60349, "data": "2024-03-16"},
    {"id": "AC-057", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.738969, "lng": -38.603399, "data": "2024-03-11"},
    {"id": "AC-058", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.739005, "lng": -38.603305, "data": "2025-12-21"},
    {"id": "AC-059", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.739238, "lng": -38.602203, "data": "2024-01-09"},
    {"id": "AC-060", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.738954, "lng": -38.603435, "data": "2024-05-17"},
    {"id": "AC-061", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.739217, "lng": -38.60227, "data": "2024-10-05"},
    {"id": "AC-062", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.718221, "lng": -38.536739, "data": "2025-06-01"},
    {"id": "AC-063", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.709199, "lng": -38.559995, "data": "2024-10-10"},
    {"id": "AC-064", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.70882, "lng": -38.560963, "data": "2024-06-14"},
    {"id": "AC-065", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.70876, "lng": -38.561123, "data": "2024-04-24"},
    {"id": "AC-066", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.709205, "lng": -38.560016, "data": "2024-02-06"},
    {"id": "AC-067", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.708772, "lng": -38.561147, "data": "2024-02-12"},
    {"id": "AC-068", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.709205, "lng": -38.560009, "data": "2025-01-01"},
    {"id": "AC-069", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.709029, "lng": -38.560467, "data": "2025-02-20"},
    {"id": "AC-070", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.70872, "lng": -38.561266, "data": "2024-06-15"},
    {"id": "AC-071", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.708684, "lng": -38.561306, "data": "2024-07-02"},
    {"id": "AC-072", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.708819, "lng": -38.560963, "data": "2024-09-30"},
    {"id": "AC-073", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.709151, "lng": -38.560147, "data": "2025-04-26"},
    {"id": "AC-074", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.709175, "lng": -38.560059, "data": "2024-08-21"},
    {"id": "AC-075", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.709137, "lng": -38.560177, "data": "2024-03-12"},
    {"id": "AC-076", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.708834, "lng": -38.560921, "data": "2025-11-26"},
    {"id": "AC-077", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.708774, "lng": -38.56111, "data": "2024-09-24"},
    {"id": "AC-078", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.709224, "lng": -38.559964, "data": "2025-09-02"},
    {"id": "AC-079", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.709161, "lng": -38.560128, "data": "2025-06-07"},
    {"id": "AC-080", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.709201, "lng": -38.559999, "data": "2025-03-22"},
    {"id": "AC-081", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.708671, "lng": -38.56139, "data": "2025-01-07"},
    {"id": "AC-082", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.709213, "lng": -38.559967, "data": "2024-11-17"},
    {"id": "AC-083", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.708877, "lng": -38.560812, "data": "2024-11-12"},
    {"id": "AC-084", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.731912, "lng": -38.523779, "data": "2024-07-15"},
    {"id": "AC-085", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.732321, "lng": -38.52382, "data": "2025-09-22"},
    {"id": "AC-086", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.731908, "lng": -38.523795, "data": "2024-10-20"},
    {"id": "AC-087", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.730915, "lng": -38.523672, "data": "2025-04-21"},
    {"id": "AC-088", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.732114, "lng": -38.523793, "data": "2025-11-05"},
    {"id": "AC-089", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.731124, "lng": -38.523682, "data": "2024-04-05"},
    {"id": "AC-090", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.730947, "lng": -38.523664, "data": "2024-07-22"},
    {"id": "AC-091", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.731482, "lng": -38.523738, "data": "2024-03-15"},
    {"id": "AC-092", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.732272, "lng": -38.52383, "data": "2025-05-21"},
    {"id": "AC-093", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.731716, "lng": -38.523758, "data": "2025-03-11"},
    {"id": "AC-094", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.730904, "lng": -38.523658, "data": "2024-02-21"},
    {"id": "AC-095", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.744377, "lng": -38.525164, "data": "2025-11-14"},
    {"id": "AC-096", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.745523, "lng": -38.525308, "data": "2025-09-19"},
    {"id": "AC-097", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.732253, "lng": -38.548784, "data": "2025-04-01"},
    {"id": "AC-098", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.732296, "lng": -38.548966, "data": "2024-09-10"},
    {"id": "AC-099", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.732235, "lng": -38.548618, "data": "2025-10-03"},
    {"id": "AC-100", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.732107, "lng": -38.547989, "data": "2024-10-05"},
    {"id": "AC-101", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.732069, "lng": -38.547649, "data": "2024-08-24"},
    {"id": "AC-102", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.73216, "lng": -38.548201, "data": "2025-02-21"},
    {"id": "AC-103", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.732117, "lng": -38.547964, "data": "2025-02-02"},
    {"id": "AC-104", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.732258, "lng": -38.548854, "data": "2025-01-24"},
    {"id": "AC-105", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.732312, "lng": -38.549121, "data": "2025-03-05"},
    {"id": "AC-106", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.732272, "lng": -38.548963, "data": "2025-05-14"},
    {"id": "AC-107", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.732118, "lng": -38.547991, "data": "2025-11-15"},
    {"id": "AC-108", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.732239, "lng": -38.548711, "data": "2024-05-10"},
    {"id": "AC-109", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.730316, "lng": -38.537089, "data": "2024-03-26"},
    {"id": "AC-110", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.730217, "lng": -38.536508, "data": "2024-09-23"},
    {"id": "AC-111", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.730142, "lng": -38.536161, "data": "2024-10-11"},
    {"id": "AC-112", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.730294, "lng": -38.537033, "data": "2025-04-26"},
    {"id": "AC-113", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.730099, "lng": -38.535915, "data": "2024-08-17"},
    {"id": "AC-114", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.730299, "lng": -38.536996, "data": "2024-09-10"},
    {"id": "AC-115", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.730182, "lng": -38.536299, "data": "2025-04-29"},
    {"id": "AC-116", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.730256, "lng": -38.536836, "data": "2025-01-12"},
    {"id": "AC-117", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.730103, "lng": -38.535862, "data": "2024-06-16"},
    {"id": "AC-118", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.730205, "lng": -38.536484, "data": "2025-08-12"},
    {"id": "AC-119", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.730301, "lng": -38.537132, "data": "2024-03-18"},
    {"id": "AC-120", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.730301, "lng": -38.537032, "data": "2025-12-01"},
    {"id": "AC-121", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.730206, "lng": -38.536496, "data": "2024-12-21"},
    {"id": "AC-122", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.73028, "lng": -38.536906, "data": "2024-01-13"},
    {"id": "AC-123", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.730294, "lng": -38.537028, "data": "2025-10-12"},
    {"id": "AC-124", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.730234, "lng": -38.536757, "data": "2025-06-18"},
    {"id": "AC-125", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.730219, "lng": -38.536615, "data": "2025-05-10"},
    {"id": "AC-126", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.730058, "lng": -38.535696, "data": "2024-09-08"},
    {"id": "AC-127", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.730212, "lng": -38.53647, "data": "2025-04-20"},
    {"id": "AC-128", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.730284, "lng": -38.536908, "data": "2024-11-28"},
    {"id": "AC-129", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.730156, "lng": -38.536153, "data": "2024-10-13"},
    {"id": "AC-130", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.730272, "lng": -38.536936, "data": "2025-06-13"},
    {"id": "AC-131", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.730188, "lng": -38.53647, "data": "2025-07-22"},
    {"id": "AC-132", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.807708, "lng": -38.607235, "data": "2024-01-18"},
    {"id": "AC-133", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.807864, "lng": -38.607348, "data": "2025-11-10"},
    {"id": "AC-134", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.808384, "lng": -38.607688, "data": "2025-07-17"},
    {"id": "AC-135", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.807575, "lng": -38.607127, "data": "2024-08-24"},
    {"id": "AC-136", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.8079, "lng": -38.607344, "data": "2025-12-07"},
    {"id": "AC-137", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.807876, "lng": -38.60735, "data": "2025-06-21"},
    {"id": "AC-138", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.808689, "lng": -38.607927, "data": "2024-08-20"},
    {"id": "AC-139", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.808279, "lng": -38.607615, "data": "2024-10-07"},
    {"id": "AC-140", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.807982, "lng": -38.607416, "data": "2025-10-15"},
    {"id": "AC-141", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.807707, "lng": -38.607223, "data": "2024-10-18"},
    {"id": "AC-142", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.80836, "lng": -38.607677, "data": "2024-09-15"},
    {"id": "AC-143", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.807709, "lng": -38.607235, "data": "2025-05-18"},
    {"id": "AC-144", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.80762, "lng": -38.607157, "data": "2025-07-30"},
    {"id": "AC-145", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.807968, "lng": -38.607397, "data": "2025-03-02"},
    {"id": "AC-146", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.808577, "lng": -38.60784, "data": "2025-01-24"},
    {"id": "AC-147", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.808362, "lng": -38.607694, "data": "2024-11-08"},
    {"id": "AC-148", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.808126, "lng": -38.607509, "data": "2024-07-31"},
    {"id": "AC-149", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.808253, "lng": -38.607603, "data": "2024-06-26"},
    {"id": "AC-150", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.808177, "lng": -38.607572, "data": "2025-04-26"},
    {"id": "AC-151", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.807868, "lng": -38.607341, "data": "2024-03-13"},
    {"id": "AC-152", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.808659, "lng": -38.607895, "data": "2025-11-08"},
    {"id": "AC-153", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.808213, "lng": -38.607581, "data": "2025-10-25"},
    {"id": "AC-154", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.807851, "lng": -38.607311, "data": "2024-06-18"},
    {"id": "AC-155", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.808458, "lng": -38.607745, "data": "2025-03-25"},
    {"id": "AC-156", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.807584, "lng": -38.607129, "data": "2025-05-27"},
    {"id": "AC-157", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.808358, "lng": -38.607687, "data": "2024-11-26"},
    {"id": "AC-158", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.823463, "lng": -38.618394, "data": "2025-08-24"},
    {"id": "AC-159", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.822893, "lng": -38.61799, "data": "2025-08-13"},
    {"id": "AC-160", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.823049, "lng": -38.618095, "data": "2024-10-11"},
    {"id": "AC-161", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.823141, "lng": -38.61818, "data": "2024-04-03"},
    {"id": "AC-162", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.823844, "lng": -38.618665, "data": "2024-06-13"},
    {"id": "AC-163", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.823075, "lng": -38.618141, "data": "2025-07-17"},
    {"id": "AC-164", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.82345, "lng": -38.618406, "data": "2025-02-17"},
    {"id": "AC-165", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.823001, "lng": -38.618061, "data": "2025-04-18"},
    {"id": "AC-166", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.823706, "lng": -38.618567, "data": "2025-10-02"},
    {"id": "AC-167", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.823616, "lng": -38.618517, "data": "2024-10-21"},
    {"id": "AC-168", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.824029, "lng": -38.618796, "data": "2024-09-02"},
    {"id": "AC-169", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.823782, "lng": -38.618618, "data": "2024-04-05"},
    {"id": "AC-170", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.82298, "lng": -38.618076, "data": "2025-10-25"},
    {"id": "AC-171", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.823894, "lng": -38.618712, "data": "2024-10-06"},
    {"id": "AC-172", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.823889, "lng": -38.618705, "data": "2025-07-18"},
    {"id": "AC-173", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.823387, "lng": -38.618359, "data": "2024-03-12"},
    {"id": "AC-174", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.823015, "lng": -38.618095, "data": "2024-09-30"},
    {"id": "AC-175", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.823768, "lng": -38.61861, "data": "2025-08-16"},
    {"id": "AC-176", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.823213, "lng": -38.618213, "data": "2025-05-10"},
    {"id": "AC-177", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.823168, "lng": -38.618192, "data": "2024-11-25"},
    {"id": "AC-178", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.822904, "lng": -38.618004, "data": "2024-08-27"},
    {"id": "AC-179", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.823259, "lng": -38.618257, "data": "2025-01-25"},
    {"id": "AC-180", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.823996, "lng": -38.618789, "data": "2025-05-22"},
    {"id": "AC-181", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.867413, "lng": -38.487645, "data": "2025-03-26"},
    {"id": "AC-182", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.86745, "lng": -38.487614, "data": "2025-02-23"},
    {"id": "AC-183", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.867421, "lng": -38.487658, "data": "2024-12-12"},
    {"id": "AC-184", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.868401, "lng": -38.487093, "data": "2025-11-21"},
    {"id": "AC-185", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.86781, "lng": -38.48743, "data": "2025-07-08"},
    {"id": "AC-186", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.868013, "lng": -38.487299, "data": "2024-08-20"},
    {"id": "AC-187", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.867771, "lng": -38.487455, "data": "2025-03-30"},
    {"id": "AC-188", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.867861, "lng": -38.487406, "data": "2024-02-27"},
    {"id": "AC-189", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.868387, "lng": -38.4871, "data": "2025-02-25"},
    {"id": "AC-190", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.868668, "lng": -38.486941, "data": "2025-09-16"},
    {"id": "AC-191", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.867646, "lng": -38.487525, "data": "2024-05-26"},
    {"id": "AC-192", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.868565, "lng": -38.487005, "data": "2025-04-21"},
    {"id": "AC-193", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.8676, "lng": -38.487531, "data": "2024-12-19"},
    {"id": "AC-194", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.867863, "lng": -38.487397, "data": "2025-04-12"},
    {"id": "AC-195", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.838386, "lng": -38.504086, "data": "2025-01-25"},
    {"id": "AC-196", "cidade": "Fortaleza", "avenida": "Av. Santos Dumont", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.739656, "lng": -38.487818, "data": "2025-11-05"},
    {"id": "AC-197", "cidade": "Fortaleza", "avenida": "Av. Santos Dumont", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.739642, "lng": -38.48804, "data": "2025-09-12"},
    {"id": "AC-198", "cidade": "Fortaleza", "avenida": "Av. Santos Dumont", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.739668, "lng": -38.488769, "data": "2025-09-13"},
    {"id": "AC-199", "cidade": "Fortaleza", "avenida": "Av. Santos Dumont", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.739664, "lng": -38.488301, "data": "2025-11-25"},
    {"id": "AC-200", "cidade": "Fortaleza", "avenida": "Av. Santos Dumont", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.739667, "lng": -38.488719, "data": "2025-10-05"},
    {"id": "AC-201", "cidade": "Fortaleza", "avenida": "Av. Santos Dumont", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.739666, "lng": -38.487564, "data": "2024-02-04"},
    {"id": "AC-202", "cidade": "Fortaleza", "avenida": "Av. Santos Dumont", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.739664, "lng": -38.488694, "data": "2024-11-30"},
    {"id": "AC-203", "cidade": "Fortaleza", "avenida": "Av. Santos Dumont", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.739646, "lng": -38.488269, "data": "2025-01-09"},
    {"id": "AC-204", "cidade": "Fortaleza", "avenida": "Av. Santos Dumont", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.739654, "lng": -38.488834, "data": "2025-05-08"},
    {"id": "AC-205", "cidade": "Fortaleza", "avenida": "Av. Santos Dumont", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.739647, "lng": -38.488366, "data": "2025-04-24"},
    {"id": "AC-206", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.735066, "lng": -38.519762, "data": "2025-07-24"},
    {"id": "AC-207", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.735056, "lng": -38.518889, "data": "2024-05-06"},
    {"id": "AC-208", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.735065, "lng": -38.518977, "data": "2025-01-25"},
    {"id": "AC-209", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.735082, "lng": -38.520311, "data": "2025-04-27"},
    {"id": "AC-210", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.735062, "lng": -38.518822, "data": "2024-08-14"},
    {"id": "AC-211", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.735076, "lng": -38.520078, "data": "2025-10-26"},
    {"id": "AC-212", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.735067, "lng": -38.519389, "data": "2025-05-19"},
    {"id": "AC-213", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.735066, "lng": -38.519315, "data": "2025-04-09"},
    {"id": "AC-214", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.735081, "lng": -38.51877, "data": "2025-03-05"},
    {"id": "AC-215", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.735082, "lng": -38.520139, "data": "2025-05-16"},
    {"id": "AC-216", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.73507, "lng": -38.520307, "data": "2024-08-10"},
    {"id": "AC-217", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.735074, "lng": -38.518771, "data": "2025-12-03"},
    {"id": "AC-218", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.735059, "lng": -38.518812, "data": "2025-02-11"},
    {"id": "AC-219", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.735063, "lng": -38.518751, "data": "2024-04-03"},
    {"id": "AC-220", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.735081, "lng": -38.52008, "data": "2024-02-21"},
    {"id": "AC-221", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.735071, "lng": -38.519777, "data": "2024-07-29"},
    {"id": "AC-222", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.226827, "lng": -39.347665, "data": "2024-12-02"},
    {"id": "AC-223", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -7.226651, "lng": -39.34766, "data": "2024-05-28"},
    {"id": "AC-224", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -7.226832, "lng": -39.347678, "data": "2025-11-07"},
    {"id": "AC-225", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.227146, "lng": -39.347664, "data": "2025-08-25"},
    {"id": "AC-226", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero", "tipo": "Capotamento", "severidade": "Fatal", "lat": -7.227472, "lng": -39.347666, "data": "2025-06-22"},
    {"id": "AC-227", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -7.227203, "lng": -39.347657, "data": "2025-06-09"},
    {"id": "AC-228", "cidade": "Juazeiro do Norte", "avenida": "Av. Leão Sampaio", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -7.245639, "lng": -39.322269, "data": "2025-11-05"},
    {"id": "AC-229", "cidade": "Juazeiro do Norte", "avenida": "Av. Leão Sampaio", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -7.246457, "lng": -39.322247, "data": "2025-05-05"},
    {"id": "AC-230", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.228611, "lng": -39.301541, "data": "2024-03-16"},
    {"id": "AC-231", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -7.227761, "lng": -39.301538, "data": "2024-10-08"},
    {"id": "AC-232", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -7.228539, "lng": -39.301527, "data": "2025-09-03"},
    {"id": "AC-233", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.228433, "lng": -39.301525, "data": "2025-12-19"},
    {"id": "AC-234", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -7.227503, "lng": -39.301537, "data": "2024-08-08"},
    {"id": "AC-235", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.228774, "lng": -39.30154, "data": "2025-02-12"},
    {"id": "AC-236", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -7.228162, "lng": -39.301519, "data": "2025-01-18"},
    {"id": "AC-237", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.227474, "lng": -39.301537, "data": "2024-03-28"},
    {"id": "AC-238", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -7.227925, "lng": -39.301527, "data": "2025-07-23"},
    {"id": "AC-239", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.227271, "lng": -39.301527, "data": "2025-02-24"},
    {"id": "AC-240", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -7.2286, "lng": -39.301532, "data": "2024-10-21"},
    {"id": "AC-241", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.228359, "lng": -39.301528, "data": "2024-06-07"},
    {"id": "AC-242", "cidade": "Juazeiro do Norte", "avenida": "Av. Virgílio Távora", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -7.211643, "lng": -39.298735, "data": "2025-01-11"},
    {"id": "AC-243", "cidade": "Juazeiro do Norte", "avenida": "Av. Virgílio Távora", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.211655, "lng": -39.299179, "data": "2025-07-28"},
    {"id": "AC-244", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.205577, "lng": -39.317887, "data": "2025-09-15"},
    {"id": "AC-245", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.205413, "lng": -39.317873, "data": "2024-10-06"},
    {"id": "AC-246", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.206367, "lng": -39.317886, "data": "2024-07-04"},
    {"id": "AC-247", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.205609, "lng": -39.317882, "data": "2025-10-10"},
    {"id": "AC-248", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.205976, "lng": -39.317874, "data": "2025-03-05"},
    {"id": "AC-249", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -7.206255, "lng": -39.317884, "data": "2025-08-04"},
    {"id": "AC-250", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -7.206806, "lng": -39.317884, "data": "2024-02-20"},
    {"id": "AC-251", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.206338, "lng": -39.317872, "data": "2025-09-13"},
    {"id": "AC-252", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -7.206344, "lng": -39.31789, "data": "2024-12-19"},
    {"id": "AC-253", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.206352, "lng": -39.31788, "data": "2025-06-23"},
    {"id": "AC-254", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -7.206168, "lng": -39.317865, "data": "2024-02-26"},
    {"id": "AC-255", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.205809, "lng": -39.317866, "data": "2024-09-18"},
    {"id": "AC-256", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.20622, "lng": -39.31789, "data": "2024-06-28"},
    {"id": "AC-257", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -7.205637, "lng": -39.317887, "data": "2025-11-15"},
    {"id": "AC-258", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -7.205995, "lng": -39.317885, "data": "2025-03-22"},
    {"id": "AC-259", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -7.205343, "lng": -39.317867, "data": "2025-03-15"},
    {"id": "AC-260", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.206677, "lng": -39.317869, "data": "2025-02-18"},
    {"id": "AC-261", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -7.205796, "lng": -39.317869, "data": "2025-04-16"},
    {"id": "AC-262", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -7.205345, "lng": -39.317882, "data": "2024-09-06"},
    {"id": "AC-263", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -7.206437, "lng": -39.317888, "data": "2024-12-13"},
    {"id": "AC-264", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -7.205454, "lng": -39.31787, "data": "2025-06-27"},
    {"id": "AC-265", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.206831, "lng": -39.317873, "data": "2024-08-29"},
    {"id": "AC-266", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.205854, "lng": -39.317876, "data": "2025-11-02"},
    {"id": "AC-267", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.205317, "lng": -39.317866, "data": "2025-07-31"},
    {"id": "AC-268", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -7.205702, "lng": -39.317875, "data": "2025-10-20"},
    {"id": "AC-269", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -7.206603, "lng": -39.317892, "data": "2024-06-03"},
    {"id": "AC-270", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.686426, "lng": -40.345714, "data": "2025-08-28"},
    {"id": "AC-271", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.686412, "lng": -40.345663, "data": "2024-02-08"},
    {"id": "AC-272", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.686421, "lng": -40.345415, "data": "2025-09-21"},
    {"id": "AC-273", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.686429, "lng": -40.346439, "data": "2025-04-05"},
    {"id": "AC-274", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.686407, "lng": -40.346586, "data": "2025-05-02"},
    {"id": "AC-275", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.686407, "lng": -40.346882, "data": "2024-03-27"},
    {"id": "AC-276", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.686406, "lng": -40.34628, "data": "2025-03-25"},
    {"id": "AC-277", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.686418, "lng": -40.346617, "data": "2025-01-31"},
    {"id": "AC-278", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.686411, "lng": -40.345794, "data": "2024-03-08"},
    {"id": "AC-279", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.68642, "lng": -40.34563, "data": "2025-11-03"},
    {"id": "AC-280", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.686423, "lng": -40.346603, "data": "2025-08-19"},
    {"id": "AC-281", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.686409, "lng": -40.34685, "data": "2024-05-12"},
    {"id": "AC-282", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.686421, "lng": -40.346864, "data": "2025-10-20"},
    {"id": "AC-283", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.686411, "lng": -40.346762, "data": "2024-04-05"},
    {"id": "AC-284", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.686417, "lng": -40.346464, "data": "2024-11-12"},
    {"id": "AC-285", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.686428, "lng": -40.34589, "data": "2024-07-15"},
    {"id": "AC-286", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.686426, "lng": -40.345949, "data": "2025-06-03"},
    {"id": "AC-287", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.686406, "lng": -40.346786, "data": "2025-11-08"},
    {"id": "AC-288", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.686415, "lng": -40.345467, "data": "2024-06-06"},
    {"id": "AC-289", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.686411, "lng": -40.345417, "data": "2025-03-24"},
    {"id": "AC-290", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.686404, "lng": -40.345777, "data": "2025-09-17"},
    {"id": "AC-291", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.705196, "lng": -40.337656, "data": "2024-11-12"},
    {"id": "AC-292", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.705193, "lng": -40.337662, "data": "2025-01-11"},
    {"id": "AC-293", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.705182, "lng": -40.337495, "data": "2025-01-26"},
    {"id": "AC-294", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.705195, "lng": -40.337387, "data": "2025-09-11"},
    {"id": "AC-295", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.70519, "lng": -40.336781, "data": "2025-07-21"},
    {"id": "AC-296", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.705187, "lng": -40.337608, "data": "2024-10-18"},
    {"id": "AC-297", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.705176, "lng": -40.336855, "data": "2024-05-30"},
    {"id": "AC-298", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.705177, "lng": -40.337132, "data": "2024-12-23"},
    {"id": "AC-299", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.677222, "lng": -40.365694, "data": "2025-01-30"},
    {"id": "AC-300", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.676972, "lng": -40.365693, "data": "2025-10-27"},
    {"id": "AC-301", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.677455, "lng": -40.365703, "data": "2025-12-13"},
    {"id": "AC-302", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.676672, "lng": -40.365695, "data": "2024-01-06"},
    {"id": "AC-303", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.677244, "lng": -40.365702, "data": "2025-07-15"},
    {"id": "AC-304", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.676786, "lng": -40.365714, "data": "2024-08-31"},
    {"id": "AC-305", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.677387, "lng": -40.365714, "data": "2025-04-13"},
    {"id": "AC-306", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.676621, "lng": -40.365709, "data": "2024-01-17"},
    {"id": "AC-307", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.67779, "lng": -40.365694, "data": "2025-03-15"},
    {"id": "AC-308", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.676992, "lng": -40.365696, "data": "2025-11-11"},
    {"id": "AC-309", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.677749, "lng": -40.365695, "data": "2025-07-11"},
    {"id": "AC-310", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.678103, "lng": -40.365694, "data": "2025-04-26"},
    {"id": "AC-311", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.67696, "lng": -40.365712, "data": "2024-12-31"},
    {"id": "AC-312", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.676995, "lng": -40.365711, "data": "2025-08-18"},
    {"id": "AC-313", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.677603, "lng": -40.365715, "data": "2024-12-12"},
    {"id": "AC-314", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.677128, "lng": -40.365697, "data": "2025-12-13"},
    {"id": "AC-315", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.677483, "lng": -40.365694, "data": "2024-02-07"},
    {"id": "AC-316", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.677384, "lng": -40.365707, "data": "2024-11-19"},
    {"id": "AC-317", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.676864, "lng": -40.365701, "data": "2025-04-29"},
    {"id": "AC-318", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.677921, "lng": -40.365714, "data": "2024-02-18"},
    {"id": "AC-319", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.677005, "lng": -40.365693, "data": "2025-03-23"},
    {"id": "AC-320", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.676692, "lng": -40.365694, "data": "2024-12-13"},
    {"id": "AC-321", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.676877, "lng": -40.365691, "data": "2024-09-30"},
    {"id": "AC-322", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.676703, "lng": -40.365696, "data": "2024-07-03"},
    {"id": "AC-323", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.677593, "lng": -40.365694, "data": "2024-11-09"},
    {"id": "AC-324", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.677897, "lng": -40.365717, "data": "2024-12-25"},
    {"id": "AC-325", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.677906, "lng": -40.365698, "data": "2025-03-21"},
    {"id": "AC-326", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.6781, "lng": -40.365709, "data": "2025-11-18"},
    {"id": "AC-327", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.666933, "lng": -40.368596, "data": "2024-02-01"},
    {"id": "AC-328", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.666929, "lng": -40.368516, "data": "2024-05-09"},
    {"id": "AC-329", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.666931, "lng": -40.368392, "data": "2025-08-03"},
    {"id": "AC-330", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.666929, "lng": -40.368866, "data": "2025-01-15"},
    {"id": "AC-331", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.666915, "lng": -40.368921, "data": "2025-02-11"},
    {"id": "AC-332", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.666929, "lng": -40.368769, "data": "2024-07-09"},
    {"id": "AC-333", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.66691, "lng": -40.368688, "data": "2024-09-23"},
    {"id": "AC-334", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.666931, "lng": -40.369238, "data": "2024-07-23"},
    {"id": "AC-335", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.666931, "lng": -40.368328, "data": "2024-03-30"},
    {"id": "AC-336", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.666913, "lng": -40.369815, "data": "2024-03-07"},
    {"id": "AC-337", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.666929, "lng": -40.369292, "data": "2025-12-18"},
    {"id": "AC-338", "cidade": "Sobral", "avenida": "Av. Dr. Guarany", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.684768, "lng": -40.343539, "data": "2024-05-22"},
    {"id": "AC-339", "cidade": "Sobral", "avenida": "Av. Dr. Guarany", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.684673, "lng": -40.343544, "data": "2025-01-12"},
    {"id": "AC-340", "cidade": "Caucaia", "avenida": "Rodovia CE-085", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.648702, "lng": -38.810583, "data": "2024-03-08"},
    {"id": "AC-341", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.732151, "lng": -38.653495, "data": "2025-02-23"},
    {"id": "AC-342", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.732146, "lng": -38.654192, "data": "2025-04-05"},
    {"id": "AC-343", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.73215, "lng": -38.65365, "data": "2025-10-17"},
    {"id": "AC-344", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.732154, "lng": -38.654724, "data": "2024-02-26"},
    {"id": "AC-345", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.732168, "lng": -38.654529, "data": "2024-11-26"},
    {"id": "AC-346", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.732171, "lng": -38.654309, "data": "2024-10-17"},
    {"id": "AC-347", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.732153, "lng": -38.65432, "data": "2024-10-08"},
    {"id": "AC-348", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.732162, "lng": -38.653807, "data": "2025-10-18"},
    {"id": "AC-349", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.732156, "lng": -38.653324, "data": "2025-09-11"},
    {"id": "AC-350", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.732172, "lng": -38.65334, "data": "2024-03-24"},
    {"id": "AC-351", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.73216, "lng": -38.653557, "data": "2025-08-08"},
    {"id": "AC-352", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.732171, "lng": -38.653556, "data": "2024-10-23"},
    {"id": "AC-353", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.732148, "lng": -38.65436, "data": "2024-10-31"},
    {"id": "AC-354", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.732171, "lng": -38.653516, "data": "2025-05-10"},
    {"id": "AC-355", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.73215, "lng": -38.653781, "data": "2024-12-19"},
    {"id": "AC-356", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.732171, "lng": -38.654231, "data": "2024-04-18"},
    {"id": "AC-357", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.732152, "lng": -38.653692, "data": "2024-05-24"},
    {"id": "AC-358", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.732148, "lng": -38.653824, "data": "2025-03-04"},
    {"id": "AC-359", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.741084, "lng": -38.602411, "data": "2024-11-16"},
    {"id": "AC-360", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.741092, "lng": -38.601499, "data": "2025-05-25"},
    {"id": "AC-361", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.74108, "lng": -38.602095, "data": "2025-06-01"},
    {"id": "AC-362", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.741088, "lng": -38.601441, "data": "2024-02-21"},
    {"id": "AC-363", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.741086, "lng": -38.60117, "data": "2024-10-19"},
    {"id": "AC-364", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.741082, "lng": -38.60236, "data": "2025-01-09"},
    {"id": "AC-365", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.741087, "lng": -38.601991, "data": "2025-07-29"},
    {"id": "AC-366", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.73464, "lng": -38.659367, "data": "2025-07-17"},
    {"id": "AC-367", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.73518, "lng": -38.659354, "data": "2024-05-11"},
    {"id": "AC-368", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.734035, "lng": -38.659373, "data": "2025-07-25"},
    {"id": "AC-369", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.733754, "lng": -38.659348, "data": "2025-02-15"},
    {"id": "AC-370", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.734458, "lng": -38.659359, "data": "2025-04-30"},
    {"id": "AC-371", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.734539, "lng": -38.659354, "data": "2024-12-01"},
    {"id": "AC-372", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.734092, "lng": -38.659353, "data": "2024-11-02"},
    {"id": "AC-373", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.73481, "lng": -38.659355, "data": "2025-07-30"},
    {"id": "AC-374", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.73505, "lng": -38.659364, "data": "2025-03-02"},
    {"id": "AC-375", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.735036, "lng": -38.659372, "data": "2025-09-03"},
    {"id": "AC-376", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.735157, "lng": -38.659355, "data": "2025-08-14"},
    {"id": "AC-377", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.734298, "lng": -38.659364, "data": "2025-10-06"},
    {"id": "AC-378", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.735016, "lng": -38.659365, "data": "2024-02-02"},
    {"id": "AC-379", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.734959, "lng": -38.659351, "data": "2024-11-17"},
    {"id": "AC-380", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.734736, "lng": -38.659354, "data": "2025-09-18"},
    {"id": "AC-381", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.733662, "lng": -38.659365, "data": "2024-05-21"},
    {"id": "AC-382", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.734852, "lng": -38.659365, "data": "2025-06-22"},
    {"id": "AC-383", "cidade": "Caucaia", "avenida": "Av. Central", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.684282, "lng": -38.653795, "data": "2025-07-13"},
    {"id": "AC-384", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.84074, "lng": -38.583885, "data": "2025-09-16"},
    {"id": "AC-385", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.852993, "lng": -38.642783, "data": "2024-10-31"},
    {"id": "AC-386", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.852989, "lng": -38.643603, "data": "2024-11-20"},
    {"id": "AC-387", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.852997, "lng": -38.642542, "data": "2024-10-21"},
    {"id": "AC-388", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.853011, "lng": -38.642451, "data": "2024-12-19"},
    {"id": "AC-389", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.853004, "lng": -38.643677, "data": "2024-03-21"},
    {"id": "AC-390", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.85301, "lng": -38.642629, "data": "2024-08-07"},
    {"id": "AC-391", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.853002, "lng": -38.642555, "data": "2024-05-20"},
    {"id": "AC-392", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.852993, "lng": -38.642406, "data": "2025-11-16"},
    {"id": "AC-393", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.853, "lng": -38.643234, "data": "2025-02-27"},
    {"id": "AC-394", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.877594, "lng": -38.622372, "data": "2025-07-17"},
    {"id": "AC-395", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.877312, "lng": -38.622365, "data": "2025-05-03"},
    {"id": "AC-396", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.878097, "lng": -38.622361, "data": "2025-10-23"},
    {"id": "AC-397", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.876841, "lng": -38.622357, "data": "2025-07-01"},
    {"id": "AC-398", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.878163, "lng": -38.622355, "data": "2025-03-03"},
    {"id": "AC-399", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.877296, "lng": -38.62236, "data": "2025-05-22"},
    {"id": "AC-400", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.876857, "lng": -38.62236, "data": "2024-02-08"},
    {"id": "AC-401", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.876992, "lng": -38.622367, "data": "2024-10-18"},
    {"id": "AC-402", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.878005, "lng": -38.62236, "data": "2025-05-31"},
    {"id": "AC-403", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.877668, "lng": -38.622348, "data": "2025-04-14"},
    {"id": "AC-404", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.878067, "lng": -38.622351, "data": "2024-10-29"},
    {"id": "AC-405", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.8781, "lng": -38.622368, "data": "2025-03-13"},
    {"id": "AC-406", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.877583, "lng": -38.62237, "data": "2024-05-23"},
    {"id": "AC-407", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.878232, "lng": -38.622358, "data": "2024-08-29"},
    {"id": "AC-408", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.877727, "lng": -38.622355, "data": "2025-08-09"},
    {"id": "AC-409", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.876932, "lng": -38.622363, "data": "2025-11-14"},
    {"id": "AC-410", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.87719, "lng": -38.62235, "data": "2025-12-21"},
    {"id": "AC-411", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.8769, "lng": -38.622352, "data": "2025-01-11"},
    {"id": "AC-412", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.877686, "lng": -38.622354, "data": "2025-04-10"},
    {"id": "AC-413", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.869959, "lng": -38.614989, "data": "2025-07-04"},
    {"id": "AC-414", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.869959, "lng": -38.615335, "data": "2024-03-24"},
    {"id": "AC-415", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.869954, "lng": -38.615104, "data": "2024-04-24"},
    {"id": "AC-416", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.86996, "lng": -38.614191, "data": "2025-07-03"},
    {"id": "AC-417", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.869966, "lng": -38.614364, "data": "2025-11-27"},
    {"id": "AC-418", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.869976, "lng": -38.614168, "data": "2025-04-01"},
    {"id": "AC-419", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.869955, "lng": -38.615054, "data": "2025-07-31"},
    {"id": "AC-420", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.869964, "lng": -38.614262, "data": "2025-02-09"},
    {"id": "AC-421", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.86997, "lng": -38.614608, "data": "2024-02-16"},
    {"id": "AC-422", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.869959, "lng": -38.614071, "data": "2024-03-11"},
    {"id": "AC-423", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.869972, "lng": -38.615061, "data": "2024-05-18"},
    {"id": "AC-424", "cidade": "Maracanaú", "avenida": "Av. Dr. Almir Pinto", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.857935, "lng": -38.653824, "data": "2025-04-04"},
    {"id": "AC-425", "cidade": "Maracanaú", "avenida": "Av. Dr. Almir Pinto", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.857767, "lng": -38.653714, "data": "2024-05-16"},
    {"id": "AC-426", "cidade": "Rodovias", "avenida": "Rodovia CE-040", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.904082, "lng": -38.441173, "data": "2025-06-25"},
    {"id": "AC-427", "cidade": "Rodovias", "avenida": "Rodovia CE-040", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.903557, "lng": -38.44157, "data": "2024-11-01"},
    {"id": "AC-428", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -4.077794, "lng": -38.499936, "data": "2024-09-10"},
    {"id": "AC-429", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -4.077499, "lng": -38.499935, "data": "2024-02-02"},
    {"id": "AC-430", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -4.076971, "lng": -38.499953, "data": "2024-09-03"},
    {"id": "AC-431", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -4.077211, "lng": -38.499944, "data": "2025-11-19"},
    {"id": "AC-432", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -4.077416, "lng": -38.499951, "data": "2025-03-25"},
    {"id": "AC-433", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -4.077124, "lng": -38.49993, "data": "2024-05-23"},
    {"id": "AC-434", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -4.077604, "lng": -38.499942, "data": "2024-11-22"},
    {"id": "AC-435", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -4.077969, "lng": -38.499955, "data": "2024-11-05"},
    {"id": "AC-436", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -4.076536, "lng": -38.499949, "data": "2024-11-03"},
    {"id": "AC-437", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -4.077808, "lng": -38.499933, "data": "2025-10-03"},
    {"id": "AC-438", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -4.077798, "lng": -38.499944, "data": "2025-10-20"},
    {"id": "AC-439", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -4.077982, "lng": -38.499934, "data": "2025-02-22"},
    {"id": "AC-440", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -4.076999, "lng": -38.499938, "data": "2024-09-03"},
    {"id": "AC-441", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -4.077063, "lng": -38.499929, "data": "2024-02-29"},
    {"id": "AC-442", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -4.078123, "lng": -38.49994, "data": "2025-02-01"},
    {"id": "AC-443", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -4.077135, "lng": -38.49993, "data": "2025-01-14"},
    {"id": "AC-444", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -4.076735, "lng": -38.499932, "data": "2025-01-21"},
    {"id": "AC-445", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -4.077838, "lng": -38.499939, "data": "2025-08-24"},
    {"id": "AC-446", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -4.07781, "lng": -38.499936, "data": "2024-11-06"},
    {"id": "AC-447", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -4.07728, "lng": -38.499942, "data": "2025-05-05"},
    {"id": "AC-448", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -4.076751, "lng": -38.499933, "data": "2024-09-02"},
    {"id": "AC-449", "cidade": "Rodovias", "avenida": "Rodovia CE-040", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.824908, "lng": -38.497942, "data": "2024-11-11"},
    {"id": "AC-450", "cidade": "Rodovias", "avenida": "Rodovia CE-040", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.825045, "lng": -38.497833, "data": "2025-04-25"},
    {"id": "AC-451", "cidade": "Rodovias", "avenida": "Rodovia CE-085", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.540221, "lng": -39.06088, "data": "2024-08-14"},
    {"id": "AC-452", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.67226, "lng": -39.119432, "data": "2025-03-03"},
    {"id": "AC-453", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.672254, "lng": -39.119478, "data": "2024-09-08"},
    {"id": "AC-454", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.672254, "lng": -39.119123, "data": "2025-05-15"},
    {"id": "AC-455", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.672264, "lng": -39.120207, "data": "2024-12-26"},
    {"id": "AC-456", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.672268, "lng": -39.119078, "data": "2025-10-19"},
    {"id": "AC-457", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.672261, "lng": -39.120121, "data": "2025-11-15"},
    {"id": "AC-458", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.672264, "lng": -39.119623, "data": "2024-03-10"},
    {"id": "AC-459", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.672254, "lng": -39.119725, "data": "2024-03-02"},
    {"id": "AC-460", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.672249, "lng": -39.120227, "data": "2025-11-06"},
    {"id": "AC-461", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.672255, "lng": -39.119624, "data": "2024-01-18"},
    {"id": "AC-462", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.672254, "lng": -39.119929, "data": "2025-05-29"},
    {"id": "AC-463", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.928781, "lng": -38.608306, "data": "2024-04-19"},
    {"id": "AC-464", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.927964, "lng": -38.6083, "data": "2025-06-23"},
    {"id": "AC-465", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.928093, "lng": -38.608311, "data": "2025-01-17"},
    {"id": "AC-466", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.928019, "lng": -38.608309, "data": "2024-11-03"},
    {"id": "AC-467", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.9291, "lng": -38.608296, "data": "2024-04-05"},
    {"id": "AC-468", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.92875, "lng": -38.608296, "data": "2025-12-20"},
    {"id": "AC-469", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.927984, "lng": -38.608313, "data": "2025-08-02"},
    {"id": "AC-470", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.927624, "lng": -38.608304, "data": "2024-08-23"},
    {"id": "AC-471", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.927703, "lng": -38.6083, "data": "2024-10-04"},
    {"id": "AC-472", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.928308, "lng": -38.608304, "data": "2025-07-31"},
    {"id": "AC-473", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.928592, "lng": -38.608309, "data": "2024-07-31"},
    {"id": "AC-474", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.929031, "lng": -38.608304, "data": "2024-03-19"},
    {"id": "AC-475", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.928885, "lng": -38.60829, "data": "2025-11-24"},
    {"id": "AC-476", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.928112, "lng": -38.608299, "data": "2025-12-06"},
    {"id": "AC-477", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.928837, "lng": -38.608296, "data": "2024-04-10"},
    {"id": "AC-478", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.929093, "lng": -38.608292, "data": "2025-09-01"},
    {"id": "AC-479", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.929047, "lng": -38.608294, "data": "2025-04-06"},
    {"id": "AC-480", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.928733, "lng": -38.608305, "data": "2024-07-09"},
    {"id": "AC-481", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.928965, "lng": -38.608315, "data": "2024-10-29"},
    {"id": "AC-482", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.927825, "lng": -38.608305, "data": "2025-01-24"},
    {"id": "AC-483", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.928937, "lng": -38.608295, "data": "2025-01-04"},
    {"id": "AC-484", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.928363, "lng": -38.608292, "data": "2024-10-03"},
    {"id": "AC-485", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.928299, "lng": -38.608289, "data": "2025-07-22"},
    {"id": "AC-486", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.928532, "lng": -38.608304, "data": "2024-04-05"},
    {"id": "AC-487", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.929058, "lng": -38.608295, "data": "2024-10-25"},
    {"id": "AC-488", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.929053, "lng": -38.6083, "data": "2024-09-05"},
    {"id": "AC-489", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.928591, "lng": -38.608299, "data": "2024-10-02"},
    {"id": "AC-490", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.740309, "lng": -38.586801, "data": "2024-10-09"},
    {"id": "AC-491", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.740309, "lng": -38.587042, "data": "2024-09-09"},
    {"id": "AC-492", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.740315, "lng": -38.600372, "data": "2024-04-19"},
    {"id": "AC-493", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.740304, "lng": -38.600314, "data": "2025-01-24"},
    {"id": "AC-494", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.740312, "lng": -38.60026, "data": "2024-05-19"},
    {"id": "AC-495", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.740321, "lng": -38.598282, "data": "2024-11-17"},
    {"id": "AC-496", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.740314, "lng": -38.598267, "data": "2025-08-12"},
    {"id": "AC-497", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.740307, "lng": -38.598224, "data": "2025-01-08"},
    {"id": "AC-498", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.740316, "lng": -38.597821, "data": "2024-07-03"},
    {"id": "AC-499", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.740306, "lng": -38.598143, "data": "2024-08-02"},
    {"id": "AC-500", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.74032, "lng": -38.59771, "data": "2025-11-20"},
    {"id": "AC-501", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.740304, "lng": -38.597662, "data": "2025-03-09"},
    {"id": "AC-502", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.740314, "lng": -38.597617, "data": "2025-08-19"},
    {"id": "AC-503", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.740318, "lng": -38.59701, "data": "2025-07-10"},
    {"id": "AC-504", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.740304, "lng": -38.596954, "data": "2025-08-31"},
    {"id": "AC-505", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.74032, "lng": -38.597157, "data": "2024-06-19"},
    {"id": "AC-506", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.816487, "lng": -38.482692, "data": "2024-12-05"},
    {"id": "AC-507", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.816335, "lng": -38.483769, "data": "2024-08-15"},
    {"id": "AC-508", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.816222, "lng": -38.484442, "data": "2024-08-14"},
    {"id": "AC-509", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.816133, "lng": -38.485096, "data": "2025-12-08"},
    {"id": "AC-510", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.815994, "lng": -38.485991, "data": "2024-10-29"},
    {"id": "AC-511", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.815982, "lng": -38.486094, "data": "2024-12-22"},
    {"id": "AC-512", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.815878, "lng": -38.486865, "data": "2024-12-22"},
    {"id": "AC-513", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.815728, "lng": -38.487798, "data": "2024-03-09"},
    {"id": "AC-514", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.815767, "lng": -38.487606, "data": "2025-10-25"},
    {"id": "AC-515", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.815634, "lng": -38.488511, "data": "2025-06-12"},
    {"id": "AC-516", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.815511, "lng": -38.489219, "data": "2024-08-25"},
    {"id": "AC-517", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.815317, "lng": -38.490482, "data": "2025-02-09"},
    {"id": "AC-518", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.80727, "lng": -38.612977, "data": "2025-03-15"},
    {"id": "AC-519", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.809464, "lng": -38.612963, "data": "2025-08-14"},
    {"id": "AC-520", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.808979, "lng": -38.612951, "data": "2024-07-20"},
    {"id": "AC-521", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.810854, "lng": -38.612968, "data": "2025-10-16"},
    {"id": "AC-522", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.811461, "lng": -38.61296, "data": "2024-12-22"},
    {"id": "AC-523", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.812294, "lng": -38.612957, "data": "2025-09-21"},
    {"id": "AC-524", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.813249, "lng": -38.61296, "data": "2024-11-08"},
    {"id": "AC-525", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.812906, "lng": -38.612958, "data": "2025-03-04"},
    {"id": "AC-526", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.814311, "lng": -38.612952, "data": "2025-10-12"},
    {"id": "AC-527", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.815267, "lng": -38.612973, "data": "2025-07-22"},
    {"id": "AC-528", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.814605, "lng": -38.612977, "data": "2025-09-26"},
    {"id": "AC-529", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.81483, "lng": -38.612974, "data": "2024-07-18"},
    {"id": "AC-530", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.815213, "lng": -38.612974, "data": "2025-02-22"},
    {"id": "AC-531", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.816206, "lng": -38.61296, "data": "2024-06-20"},
    {"id": "AC-532", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -7.21606, "lng": -39.347665, "data": "2024-02-03"},
    {"id": "AC-533", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.218238, "lng": -39.347674, "data": "2025-08-02"},
    {"id": "AC-534", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.219224, "lng": -39.347661, "data": "2025-08-09"},
    {"id": "AC-535", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -7.219476, "lng": -39.347659, "data": "2025-07-09"},
    {"id": "AC-536", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -7.229349, "lng": -39.347675, "data": "2024-08-11"},
    {"id": "AC-537", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -7.228803, "lng": -39.347664, "data": "2024-10-31"},
    {"id": "AC-538", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.228847, "lng": -39.34766, "data": "2025-03-25"},
    {"id": "AC-539", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -7.228758, "lng": -39.347677, "data": "2025-08-25"},
    {"id": "AC-540", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.229968, "lng": -39.347658, "data": "2024-06-18"},
    {"id": "AC-541", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -7.229437, "lng": -39.347654, "data": "2025-08-06"},
    {"id": "AC-542", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.661458, "lng": -40.365715, "data": "2025-12-21"},
    {"id": "AC-543", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.663819, "lng": -40.365717, "data": "2025-11-26"},
    {"id": "AC-544", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.666293, "lng": -40.365709, "data": "2024-03-01"},
    {"id": "AC-545", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.66789, "lng": -40.3657, "data": "2024-09-12"},
    {"id": "AC-546", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.670843, "lng": -40.365692, "data": "2025-05-16"},
    {"id": "AC-547", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.672672, "lng": -40.365707, "data": "2025-04-07"},
    {"id": "AC-548", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.674195, "lng": -40.365698, "data": "2025-06-11"},
    {"id": "AC-549", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.676358, "lng": -40.365716, "data": "2025-05-14"},
    {"id": "AC-550", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.678202, "lng": -40.365699, "data": "2025-04-14"},
    {"id": "AC-551", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.680085, "lng": -40.365701, "data": "2025-02-11"},
    {"id": "AC-552", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.68074, "lng": -40.365715, "data": "2024-11-26"},
    {"id": "AC-553", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.741093, "lng": -38.553196, "data": "2025-05-11"},
    {"id": "AC-554", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.741095, "lng": -38.562537, "data": "2024-04-11"},
    {"id": "AC-555", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.741088, "lng": -38.5702, "data": "2025-03-27"},
    {"id": "AC-556", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.741075, "lng": -38.576603, "data": "2025-10-27"},
    {"id": "AC-557", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.741098, "lng": -38.581869, "data": "2025-11-01"},
    {"id": "AC-558", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.741093, "lng": -38.589827, "data": "2024-02-23"},
    {"id": "AC-559", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.741081, "lng": -38.595482, "data": "2025-03-15"},
    {"id": "AC-560", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.741083, "lng": -38.650989, "data": "2024-03-20"},
    {"id": "AC-561", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.741082, "lng": -38.651266, "data": "2024-01-09"},
    {"id": "AC-562", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.741085, "lng": -38.653357, "data": "2025-12-11"},
    {"id": "AC-563", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.741081, "lng": -38.653386, "data": "2024-04-15"},
    {"id": "AC-564", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.741095, "lng": -38.653482, "data": "2025-10-18"},
    {"id": "AC-565", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.741094, "lng": -38.655191, "data": "2025-09-16"},
    {"id": "AC-566", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.831005, "lng": -38.583893, "data": "2025-02-25"},
    {"id": "AC-567", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.833746, "lng": -38.58387, "data": "2024-05-23"},
    {"id": "AC-568", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.836435, "lng": -38.583878, "data": "2024-11-18"},
    {"id": "AC-569", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.839088, "lng": -38.583873, "data": "2025-07-20"},
    {"id": "AC-570", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.842238, "lng": -38.583877, "data": "2025-11-05"},
    {"id": "AC-571", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.843574, "lng": -38.583884, "data": "2025-02-05"},
    {"id": "AC-572", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.8457, "lng": -38.583876, "data": "2025-05-21"},
    {"id": "AC-573", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.847593, "lng": -38.58387, "data": "2025-06-24"},
    {"id": "AC-574", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.848848, "lng": -38.583888, "data": "2024-05-15"},
    {"id": "AC-575", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.891859, "lng": -38.514274, "data": "2025-11-30"},
    {"id": "AC-576", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.901507, "lng": -38.514281, "data": "2024-01-18"},
    {"id": "AC-577", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -4.01169, "lng": -38.514282, "data": "2025-02-11"},
    {"id": "AC-578", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -4.014887, "lng": -38.514284, "data": "2025-03-09"},
    {"id": "AC-579", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -4.016625, "lng": -38.514276, "data": "2024-06-05"},
    {"id": "AC-580", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -4.018873, "lng": -38.514288, "data": "2024-06-08"},
    {"id": "AC-581", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -4.021332, "lng": -38.514273, "data": "2024-11-13"},
    {"id": "AC-582", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -4.023082, "lng": -38.514273, "data": "2024-09-07"},
    {"id": "AC-583", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -4.024223, "lng": -38.514293, "data": "2024-02-26"},
    {"id": "AC-584", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -4.026634, "lng": -38.514272, "data": "2024-01-13"},
    {"id": "AC-585", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -4.028112, "lng": -38.514289, "data": "2025-06-19"},
    {"id": "AC-586", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -4.030274, "lng": -38.514283, "data": "2024-05-09"},
    {"id": "AC-587", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -4.030758, "lng": -38.514279, "data": "2024-01-31"},
    {"id": "AC-588", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -4.032291, "lng": -38.514285, "data": "2025-08-13"},
    {"id": "AC-589", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -4.033628, "lng": -38.514295, "data": "2025-05-26"}
];

// ==========================================================================
// APPLICATION INITIALIZATION & CONFIGURATION
// ==========================================================================

let map;
let radarMarkers = [];
let accidentMarkers = [];
let heatmapCircles = [];

let activeLayers = {
    radares: true,
    acidentes: true
};
let isHeatmapActive = false;

// Chart references
let scatterChart = null;
let topRadarsChart = null;
let severityChart = null;

// Global state variables
let selectedRadar = null;

// Simulator variables (original state values)
let simSpeedLimit = 50;
let simTolerance = 7;
let simStrategy = "seguranca"; // "seguranca" ou "arrecadacao"

// Document Ready
document.addEventListener("DOMContentLoaded", () => {
    initDashboard();
});

async function initDashboard() {
    try {
        await loadCSVData();
        console.log("CSV datasets loaded and parsed successfully from local server!");
    } catch (err) {
        console.warn("Failed to load CSV dynamically (using precompiled fallback):", err);
    }

    // Calcular cruzamento espacial dinamicamente (Haversine) em tempo de execução
    computeSpatialJoin();

    // 0. Populate Avenues Dropdown dynamically
    populateAvenuesDropdown();

    // 1. Load general stats
    calculateGeneralStats();
    
    // 2. Initialize Leaflet Map
    initMap();
    
    // 3. Render Leaflet elements
    renderMapElements();
    
    // 4. Initialize Analytics Charts
    initCharts();
    
    // 5. Run initial simulation to sync controls
    updateSimulation();
}

function haversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371000; // Raio da Terra em metros
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function computeSpatialJoin() {
    console.time("SpatialJoinJS");
    RADARES.forEach(radar => {
        let accCount = 0;
        let obitosCount = 0;
        ACIDENTES.forEach(acc => {
            const dist = haversineDistance(acc.lat, acc.lng, radar.lat, radar.lng);
            if (dist <= 100.0) {
                accCount++;
                if (acc.severidade === "Fatal") {
                    obitosCount++;
                }
            }
        });
        radar.acidentes_3anos = accCount;
        radar.obitos_3anos = obitosCount;
    });
    console.timeEnd("SpatialJoinJS");
    console.log(`Cruzamento espacial dinâmico concluído: ${RADARES.length} radares e ${ACIDENTES.length} acidentes processados.`);
}

async function loadCSVData() {
    const resRadares = await fetch('data/radares_ceara.csv');
    if (!resRadares.ok) throw new Error(`HTTP error! status: ${resRadares.status}`);
    const textRadares = await resRadares.text();
    
    const resAcidentes = await fetch('data/acidentes_ceara.csv');
    if (!resAcidentes.ok) throw new Error(`HTTP error! status: ${resAcidentes.status}`);
    const textAcidentes = await resAcidentes.text();
    
    const parsedRadares = parseCSV(textRadares);
    const parsedAcidentes = parseCSV(textAcidentes);
    
    if (parsedRadares.length > 0) {
        RADARES = parsedRadares.map(row => ({
            id: row.id,
            cidade: row.cidade,
            avenida: row.avenida,
            localizacao: row.localizacao,
            lat: parseFloat(row.latitude),
            lng: parseFloat(row.longitude),
            velocidade_limite: parseInt(row.velocidade_limite),
            multas_anuais: parseInt(row.multas_anuais),
            faturamento_estimado: parseInt(row.faturamento_estimado_anual_rs),
            acidentes_3anos: 0,
            obitos_3anos: 0,
            classificacao: row.classificacao,
            descricao: row.descricao
        }));
    }
    
    if (parsedAcidentes.length > 0) {
        ACIDENTES = parsedAcidentes.map(row => {
            let sev = row.severidade || "";
            let cleanSev = "Danos Materiais";
            const s = sev.toLowerCase().trim();
            if (s.includes("fatal") || s.includes("óbito") || s.includes("obito")) {
                cleanSev = "Fatal";
            } else if (s.includes("vít") || s.includes("vit") || s.includes("vt") || (s.includes("v") && s.includes("tima")) || s.includes("machucad")) {
                cleanSev = "Com Vítima";
            }
            return {
                id: row.id,
                cidade: row.cidade,
                avenida: row.avenida,
                tipo: row.tipo,
                severidade: cleanSev,
                lat: parseFloat(row.latitude),
                lng: parseFloat(row.longitude),
                data: row.data
            };
        });
    }
}

function parseCSV(text) {
    const lines = text.split(/\r?\n/);
    if (lines.length === 0) return [];
    
    const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
    
    const result = [];
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        
        const values = [];
        let currentValue = '';
        let inQuotes = false;
        
        for (let j = 0; j < line.length; j++) {
            const char = line[j];
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                values.push(currentValue.trim().replace(/^"|"$/g, ''));
                currentValue = '';
            } else {
                currentValue += char;
            }
        }
        values.push(currentValue.trim().replace(/^"|"$/g, ''));
        
        if (values.length >= headers.length) {
            const obj = {};
            headers.forEach((header, index) => {
                obj[header] = values[index];
            });
            result.push(obj);
        }
    }
    return result;
}

// ==========================================================================
// AVENUE DROPDOWN POPULATOR & CITY FILTER LOGIC
// ==========================================================================

function populateAvenuesDropdown() {
    const filterCidade = document.getElementById("filter-cidade").value;
    const selectAve = document.getElementById("filter-avenida");
    
    // Clear existing options except the first one
    selectAve.innerHTML = '<option value="all">Todas as vias monitoradas</option>';

    // Get all unique avenues for the selected city (or all cities)
    const avenues = new Set();
    RADARES.forEach(rad => {
        if (filterCidade === "all" || rad.cidade === filterCidade) {
            avenues.add(rad.avenida);
        }
    });
    ACIDENTES.forEach(ac => {
        if (filterCidade === "all" || ac.cidade === filterCidade) {
            avenues.add(ac.avenida);
        }
    });

    // Sort and add new options
    Array.from(avenues).sort().forEach(ave => {
        const option = document.createElement("option");
        option.value = ave;
        option.textContent = ave;
        selectAve.appendChild(option);
    });
    
    // Reset selection to all
    selectAve.value = "all";
}

function onCityFilterChange() {
    // 1. Rebuild avenues dropdown
    populateAvenuesDropdown();

    // 2. Reset selected radar
    selectedRadar = null;
    document.getElementById("radar-detail-placeholder").classList.remove("hidden");
    document.getElementById("radar-detail-content").classList.add("hidden");

    // 3. Zoom and Pan map to appropriate bounds/center
    const filterCidade = document.getElementById("filter-cidade").value;
    let center = [-5.0000, -39.5000];
    let zoom = 8;

    if (filterCidade === "Fortaleza") {
        center = [-3.7319, -38.5267];
        zoom = 12;
    } else if (filterCidade === "Juazeiro do Norte") {
        center = [-7.2244, -39.3135];
        zoom = 13;
    } else if (filterCidade === "Sobral") {
        center = [-3.6888, -40.3498];
        zoom = 13;
    } else if (filterCidade === "Caucaia") {
        center = [-3.7300, -38.6500];
        zoom = 12;
    } else if (filterCidade === "Maracanaú") {
        center = [-3.8744, -38.6258];
        zoom = 13;
    } else if (filterCidade === "Rodovias") {
        center = [-4.0000, -38.4500];
        zoom = 10;
    }

    if (map) {
        map.flyTo(center, zoom, { animate: true, duration: 1.5 });
    }

    // 4. Update data views
    applyFilters();
}

// ==========================================================================
// STATISTICS CALCULATOR
// ==========================================================================

function calculateGeneralStats() {
    const filterCidade = document.getElementById("filter-cidade").value;
    const filterAve = document.getElementById("filter-avenida").value;
    const filterClass = document.getElementById("filter-classificacao").value;

    const filteredRadares = RADARES.filter(rad => {
        if (filterCidade !== "all" && rad.cidade !== filterCidade) return false;
        if (filterAve !== "all" && rad.avenida !== filterAve) return false;
        if (filterClass !== "all" && rad.classificacao !== filterClass) return false;
        return true;
    });

    const filteredAcidentes = ACIDENTES.filter(ac => {
        if (filterCidade !== "all" && ac.cidade !== filterCidade) return false;
        if (filterAve !== "all" && ac.avenida !== filterAve) return false;
        return true;
    });

    const totalRadares = filteredRadares.length;
    const totalMultas = filteredRadares.reduce((acc, rad) => acc + rad.multas_anuais, 0);
    const totalReceita = filteredRadares.reduce((acc, rad) => acc + rad.faturamento_estimado, 0);
    const totalAcidentes = filteredAcidentes.length;
    const totalMortes = filteredAcidentes.filter(ac => ac.severidade === "Fatal").length;

    const radaresEficientes = filteredRadares.filter(rad => rad.classificacao === "Salva-Vidas" || rad.acidentes_3anos > 10).length;
    const eficiencia = totalRadares > 0 ? Math.round((radaresEficientes / totalRadares) * 100) : 0;

    const getVal = (id) => {
        const el = document.getElementById(id);
        if (!el) return 0;
        const valText = el.innerText.replace(/\./g, '').replace(/,/g, '.');
        const parsed = parseInt(valText);
        return isNaN(parsed) ? 0 : parsed;
    };
    
    const currentRadares = getVal("val-radares");
    const currentMultas = getVal("val-multas");
    const currentAcidentes = getVal("val-acidentes");
    const currentMortes = getVal("val-mortes");

    animateValue("val-radares", currentRadares, totalRadares, 500);
    animateValue("val-multas", currentMultas, totalMultas, 800, true);
    
    const recEl = document.getElementById("val-receita");
    if (recEl) {
        recEl.innerText = `R$ ${(totalReceita / 1000000).toFixed(1)}M`;
    }
    
    animateValue("val-acidentes", currentAcidentes, totalAcidentes, 600);
    animateValue("val-mortes", currentMortes, totalMortes, 500);
    
    const efEl = document.getElementById("val-eficiencia");
    if (efEl) {
        efEl.innerText = `${eficiencia}%`;
    }
}

function animateValue(id, start, end, duration, formatNumber = false) {
    const obj = document.getElementById(id);
    if (!obj) return;
    
    const range = end - start;
    if (range === 0) {
        if (formatNumber) {
            obj.innerText = end.toLocaleString('pt-BR');
        } else {
            obj.innerText = end;
        }
        return;
    }
    const minTimer = 50;
    let stepTime = Math.abs(Math.floor(duration / range));
    stepTime = Math.max(stepTime, minTimer);
    
    const startTime = new Date().getTime();
    const endTime = startTime + duration;
    let timer;
    
    function run() {
        const now = new Date().getTime();
        const remaining = Math.max((endTime - now) / duration, 0);
        const value = Math.round(end - (remaining * range));
        
        if (formatNumber) {
            obj.innerText = value.toLocaleString('pt-BR');
        } else {
            obj.innerText = value;
        }
        
        if (value == end) {
            clearInterval(timer);
        }
    }
    
    timer = setInterval(run, stepTime);
    run();
}

// ==========================================================================
// INTERACTIVE MAP (LEAFLET.JS)
// ==========================================================================

function initMap() {
    // Center of Ceara coordinates (initial state)
    map = L.map("map", {
        center: [-5.0000, -39.5000],
        zoom: 8,
        zoomControl: true,
        attributionControl: false
    });

    // Premium dark-themed map tiles (CartoDB Dark Matter)
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        maxZoom: 19,
        subdomains: "abcd"
    }).addTo(map);
}

function renderMapElements() {
    radarMarkers.forEach(m => map.removeLayer(m));
    accidentMarkers.forEach(m => map.removeLayer(m));
    heatmapCircles.forEach(m => map.removeLayer(m));
    
    radarMarkers = [];
    accidentMarkers = [];
    heatmapCircles = [];

    const filterCidade = document.getElementById("filter-cidade").value;
    const filterAve = document.getElementById("filter-avenida").value;
    const filterClass = document.getElementById("filter-classificacao").value;

    // 1. Render Radares
    if (activeLayers.radares) {
        RADARES.forEach(rad => {
            if (filterCidade !== "all" && rad.cidade !== filterCidade) return;
            if (filterAve !== "all" && rad.avenida !== filterAve) return;
            if (filterClass !== "all" && rad.classificacao !== filterClass) return;

            let colorClass = "low-fine";
            if (rad.multas_anuais > 30000) {
                colorClass = "high-fine";
            } else if (rad.multas_anuais >= 15000) {
                colorClass = "med-fine";
            }

            const size = rad.multas_anuais > 30000 ? 18 : (rad.multas_anuais >= 15000 ? 14 : 10);
            const radarIcon = L.divIcon({
                className: `radar-marker-pulse ${colorClass}`,
                iconSize: [size, size],
                iconAnchor: [size/2, size/2]
            });

            const marker = L.marker([rad.lat, rad.lng], { icon: radarIcon })
                .bindTooltip(`<strong>${rad.id}</strong>: ${rad.multas_anuais.toLocaleString('pt-BR')} multas/ano`, {
                    direction: "top",
                    className: "dark-tooltip"
                });

            marker.on("click", () => {
                showRadarDetails(rad);
            });

            marker.addTo(map);
            radarMarkers.push(marker);
        });
    }

    // 2. Render Acidentes
    if (activeLayers.acidentes) {
        ACIDENTES.forEach(ac => {
            if (filterCidade !== "all" && ac.cidade !== filterCidade) return;
            if (filterAve !== "all" && ac.avenida !== filterAve) return;

            let markerHtml = "";
            let className = "accident-marker-custom";
            let size = [20, 20];

            if (ac.severidade === "Fatal") {
                markerHtml = `<div class="acc-marker-inner fatal"><i class="fa-solid fa-skull"></i></div>`;
                size = [20, 20];
            } else if (ac.severidade === "Com Vítima") {
                markerHtml = `<div class="acc-marker-inner victim"><i class="fa-solid fa-person-falling-burst"></i></div>`;
                size = [17, 17];
            } else {
                markerHtml = `<div class="acc-marker-inner material"><i class="fa-solid fa-car-side"></i></div>`;
                size = [14, 14];
            }

            const accidentIcon = L.divIcon({
                className: className,
                html: markerHtml,
                iconSize: size,
                iconAnchor: [size[0]/2, size[1]/2]
            });

            const popupText = `
                <div style="font-family: var(--font-family); color: #fff; padding: 4px;">
                    <strong style="color: var(--color-red); font-size:0.85rem;"><i class="fa-solid fa-car-burst"></i> Sinistro ${ac.severidade}</strong><br>
                    <span style="font-size:0.75rem; color:#94a3b8;"><strong>Local:</strong> ${ac.avenida}</span><br>
                    <span style="font-size:0.75rem; color:#94a3b8;"><strong>Tipo:</strong> ${ac.tipo}</span><br>
                    <span style="font-size:0.72rem; color:#64748b;"><strong>Data:</strong> ${ac.data}</span>
                </div>
            `;

            const marker = L.marker([ac.lat, ac.lng], { icon: accidentIcon })
                .bindPopup(popupText);

            marker.addTo(map);
            accidentMarkers.push(marker);
        });
    }

    // 3. Render Heatmap (Zonas de Risco de Acidentes Reais)
    if (isHeatmapActive) {
        const riskPoints = [
            // Fortaleza
            { lat: -3.7360, lng: -38.5840, radius: 180, label: "Área Crítica: Terminal Antônio Bezerra", cidade: "Fortaleza" },
            { lat: -3.7385, lng: -38.5725, radius: 150, label: "Área Crítica: Travessia UFC Pici", cidade: "Fortaleza" },
            { lat: -3.8190, lng: -38.5020, radius: 220, label: "Área Crítica: Curva da Messejana BR-116", cidade: "Fortaleza" },
            { lat: -3.7845, lng: -38.4835, radius: 160, label: "Área Crítica: Cruzamento Oliveira Paiva", cidade: "Fortaleza" },
            { lat: -3.7995, lng: -38.5910, radius: 180, label: "Área Crítica: Entorno Terminal Siqueira", cidade: "Fortaleza" },
            { lat: -3.7345, lng: -38.5950, radius: 200, label: "Ponto Negro Desprotegido (Sem Radar)", cidade: "Fortaleza" },
            { lat: -3.7780, lng: -38.4815, radius: 180, label: "Ponto Negro Desprotegido (Sem Radar)", cidade: "Fortaleza" },
            { lat: -3.8210, lng: -38.6080, radius: 220, label: "Ponto Negro Desprotegido (Sem Radar)", cidade: "Fortaleza" },
            
            // Juazeiro do Norte
            { lat: -7.2355, lng: -39.3245, radius: 180, label: "Área Crítica: Cariri Shopping (Av. Padre Cícero)", cidade: "Juazeiro do Norte" },
            { lat: -7.2285, lng: -39.3210, radius: 180, label: "Ponto Negro Desprotegido (Sem Radar)", cidade: "Juazeiro do Norte" },
            
            // Sobral
            { lat: -3.6872, lng: -40.3521, radius: 150, label: "Área Crítica: Centro de Sobral (Av. Dom José)", cidade: "Sobral" },
            { lat: -3.6935, lng: -40.3750, radius: 150, label: "Ponto Negro Desprotegido (Sem Radar)", cidade: "Sobral" },
            
            // Caucaia
            { lat: -3.7315, lng: -38.6520, radius: 180, label: "Área Crítica: Centro de Caucaia (Av. Dom Lino)", cidade: "Caucaia" },
            { lat: -3.7390, lng: -38.6650, radius: 200, label: "Ponto Negro Desprotegido (Sem Radar)", cidade: "Caucaia" },
            
            // Maracanaú
            { lat: -3.8580, lng: -38.6185, radius: 180, label: "Área Crítica: Acesso Ceasa (Av. Mendel Steinbruch)", cidade: "Maracanaú" },
            
            // Rodovias
            { lat: -4.0920, lng: -38.5080, radius: 250, label: "Área Crítica: BR-116 km 40 (Horizonte)", cidade: "Rodovias" }
        ];

        riskPoints.forEach(p => {
            if (filterCidade !== "all" && p.cidade !== filterCidade) return;
            if (filterAve !== "all" && !p.label.includes(filterAve) && !p.label.includes("Sem Radar")) return;

            const isProtected = !p.label.includes("Sem Radar");

            const circle = L.circle([p.lat, p.lng], {
                radius: p.radius,
                color: isProtected ? "var(--color-orange)" : "var(--color-red)",
                fillColor: isProtected ? "var(--color-orange)" : "var(--color-red)",
                fillOpacity: 0.18,
                weight: 1.5,
                dashArray: "4, 4"
            }).bindTooltip(`<strong>${p.label}</strong>`, { direction: "top" });

            circle.addTo(map);
            heatmapCircles.push(circle);
        });
    }
}

function toggleLayer(layer) {
    activeLayers[layer] = !activeLayers[layer];
    
    const btn = document.getElementById(`btn-toggle-${layer}`);
    if (activeLayers[layer]) {
        btn.classList.add("active");
    } else {
        btn.classList.remove("active");
    }

    renderMapElements();
}

function toggleHeatmap() {
    isHeatmapActive = !isHeatmapActive;
    
    const btn = document.getElementById("btn-toggle-heatmap");
    if (isHeatmapActive) {
        btn.classList.add("active");
    } else {
        btn.classList.remove("active");
    }

    renderMapElements();
}

function applyFilters() {
    renderMapElements();
    updateCharts();
    calculateGeneralStats();
    updateSimulation();
}

// ==========================================================================
// RADAR DETAIL DISPLAYER
// ==========================================================================

function showRadarDetails(radar) {
    selectedRadar = radar;
    
    document.getElementById("radar-detail-placeholder").classList.add("hidden");
    const content = document.getElementById("radar-detail-content");
    content.classList.remove("hidden");

    document.getElementById("det-id").innerText = radar.id;
    document.getElementById("det-tag").innerText = radar.classificacao;
    
    const tag = document.getElementById("det-tag");
    tag.className = "detail-tag";
    if (radar.classificacao === "Arrecadador") {
        tag.classList.add("tag-arrecadador");
    } else if (radar.classificacao === "Salva-Vidas") {
        tag.classList.add("tag-seguranca");
    } else {
        tag.classList.add("tag-misto");
    }

    document.getElementById("det-local").innerText = radar.localizacao;
    document.getElementById("det-desc").innerText = radar.descricao;
    document.getElementById("det-vel").innerText = `${radar.velocidade_limite} km/h`;
    document.getElementById("det-multas").innerText = radar.multas_anuais.toLocaleString('pt-BR');
    document.getElementById("det-faturamento").innerText = `R$ ${(radar.faturamento_estimado / 1000000).toFixed(1)}M`;
    document.getElementById("det-acidentes").innerText = `${radar.acidentes_3anos} (${radar.obitos_3anos} mortes)`;

    const safetyWeight = radar.acidentes_3anos * 8;
    const revenueWeight = radar.multas_anuais / 1000;
    const totalWeight = safetyWeight + revenueWeight;
    const ratio = totalWeight > 0 ? Math.round((safetyWeight / totalWeight) * 100) : 50;
    
    const fill = document.getElementById("det-diagnosis-fill");
    const revenuePercent = 100 - ratio;
    fill.style.width = `${revenuePercent}%`;

    const verdict = document.getElementById("det-verdict");
    if (revenuePercent > 70) {
        verdict.innerHTML = `Diagnóstico: <strong class="text-orange"><i class="fa-solid fa-wallet"></i> Radar de Receita (Financeiro)</strong>`;
    } else if (revenuePercent < 35) {
        verdict.innerHTML = `Diagnóstico: <strong class="text-green"><i class="fa-solid fa-shield-halved"></i> Protetor Crítico (Salva-Vidas)</strong>`;
    } else {
        verdict.innerHTML = `Diagnóstico: <strong class="text-cyan"><i class="fa-solid fa-scale-balanced"></i> Radar Híbrido (Segurança/Fluxo)</strong>`;
    }
}

// ==========================================================================
// CHARTS & ANALYTICS (CHART.JS)
// ==========================================================================

function initCharts() {
    Chart.defaults.color = "#94a3b8";
    Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
    Chart.defaults.borderColor = "rgba(255,255,255,0.06)";

    // 1. Scatter Chart: Fines vs Accidents
    const ctxScatter = document.getElementById("scatterChart").getContext("2d");
    
    const scatterData = RADARES.map(rad => ({
        x: rad.multas_anuais,
        y: rad.acidentes_3anos,
        label: rad.id,
        local: rad.localizacao,
        classification: rad.classificacao
    }));

    scatterChart = new Chart(ctxScatter, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Fotossensores Ceará',
                data: scatterData,
                backgroundColor: scatterData.map(d => {
                    if (d.classification === "Arrecadador") return 'rgba(255, 123, 0, 0.85)';
                    if (d.classification === "Salva-Vidas") return 'rgba(0, 230, 118, 0.85)';
                    return 'rgba(0, 240, 255, 0.85)';
                }),
                borderColor: scatterData.map(d => {
                    if (d.classification === "Arrecadador") return 'var(--color-orange)';
                    if (d.classification === "Salva-Vidas") return 'var(--color-green)';
                    return 'var(--color-cyan)';
                }),
                borderWidth: 1.5,
                pointRadius: 7,
                pointHoverRadius: 9,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 18, 28, 0.95)',
                    titleColor: '#fff',
                    bodyColor: '#94a3b8',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                    padding: 10,
                    callbacks: {
                        label: function(context) {
                            const point = context.raw;
                            return [
                                `Radar: ${point.label} (${point.classification})`,
                                `Local: ${point.local}`,
                                `Multas/Ano: ${point.x.toLocaleString('pt-BR')}`,
                                `Acidentes (3a): ${point.y} ocorrências`
                            ];
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Volume de Multas Anuais (Arrecadação)',
                        color: '#94a3b8',
                        font: { size: 11, weight: 'bold' }
                    },
                    min: 0,
                    max: 60000,
                    ticks: {
                        callback: value => `${value/1000}k`
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Acidentes no Entorno (3 Anos)',
                        color: '#94a3b8',
                        font: { size: 11, weight: 'bold' }
                    },
                    min: 0,
                    max: 40
                }
            }
        }
    });

    // 2. Bar Chart: Top Radars vs Accidents
    const ctxBar = document.getElementById("topRadarsChart").getContext("2d");
    
    const topRadares = [...RADARES]
        .sort((a, b) => b.multas_anuais - a.multas_anuais)
        .slice(0, 7);

    topRadarsChart = new Chart(ctxBar, {
        type: 'bar',
        data: {
            labels: topRadares.map(r => r.id),
            datasets: [
                {
                    label: 'Multas Anuais (x100)',
                    data: topRadares.map(r => Math.round(r.multas_anuais / 100)),
                    backgroundColor: 'rgba(255, 123, 0, 0.65)',
                    borderColor: 'var(--color-orange)',
                    borderWidth: 1.5,
                    borderRadius: 4,
                    order: 1
                },
                {
                    label: 'Acidentes no Local',
                    data: topRadares.map(r => r.acidentes_3anos),
                    type: 'line',
                    borderColor: 'var(--color-red)',
                    backgroundColor: 'rgba(255, 56, 56, 0.2)',
                    borderWidth: 2.5,
                    pointBackgroundColor: '#fff',
                    tension: 0.2,
                    order: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: { boxWidth: 12, font: { size: 10 } }
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 18, 28, 0.95)',
                    callbacks: {
                        title: function(context) {
                            const idx = context[0].dataIndex;
                            return `${topRadares[idx].id} - ${topRadares[idx].avenida}`;
                        },
                        label: function(context) {
                            const idx = context.dataIndex;
                            if (context.datasetIndex === 0) {
                                return `Multas Anuais: ${topRadares[idx].multas_anuais.toLocaleString('pt-BR')}`;
                            } else {
                                return `Acidentes (3 anos): ${topRadares[idx].acidentes_3anos}`;
                            }
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        font: { size: 9 }
                    }
                },
                x: {
                    ticks: {
                        font: { size: 9 }
                    }
                }
            }
        }
    });

    // 3. Donut Chart: Accident Severity
    const ctxDonut = document.getElementById("accidentSeverityChart").getContext("2d");
    const fatalCount = ACIDENTES.filter(a => a.severidade === "Fatal").length;
    const injuryCount = ACIDENTES.filter(a => a.severidade === "Com Vítima").length;
    const materialCount = ACIDENTES.filter(a => a.severidade === "Danos Materiais").length;
    const totalAcc = ACIDENTES.length;

    document.getElementById("txt-fatal-p").innerText = `${((fatalCount/totalAcc)*100).toFixed(1)}% (${fatalCount})`;
    document.getElementById("txt-vitima-p").innerText = `${((injuryCount/totalAcc)*100).toFixed(1)}% (${injuryCount})`;
    document.getElementById("txt-material-p").innerText = `${((materialCount/totalAcc)*100).toFixed(1)}% (${materialCount})`;

    severityChart = new Chart(ctxDonut, {
        type: 'doughnut',
        data: {
            labels: ['Óbito', 'Com Vítima', 'Danos Materiais'],
            datasets: [{
                data: [fatalCount, injuryCount, materialCount],
                backgroundColor: [
                    'rgba(168, 0, 0, 0.85)',   // fatal (darkred)
                    'rgba(255, 123, 0, 0.85)', // com vitima (orange)
                    'rgba(255, 196, 0, 0.85)'  // danos materiais (gold)
                ],
                borderColor: [
                    '#a80000',
                    '#ff7b00',
                    '#ffc400'
                ],
                borderWidth: 1.5,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 18, 28, 0.95)',
                }
            },
            cutout: '70%'
        }
    });
}

function updateCharts() {
    const filterCidade = document.getElementById("filter-cidade").value;
    const filterAve = document.getElementById("filter-avenida").value;
    const filterClass = document.getElementById("filter-classificacao").value;

    // 1. Filtrar dados dos Radares
    const filteredRadares = RADARES.filter(rad => {
        if (filterCidade !== "all" && rad.cidade !== filterCidade) return false;
        if (filterAve !== "all" && rad.avenida !== filterAve) return false;
        if (filterClass !== "all" && rad.classificacao !== filterClass) return false;
        return true;
    });

    // Atualizar Scatter Chart
    const newScatterData = filteredRadares.map(rad => ({
        x: rad.multas_anuais,
        y: rad.acidentes_3anos,
        label: rad.id,
        local: rad.localizacao,
        classification: rad.classificacao
    }));

    scatterChart.data.datasets[0].data = newScatterData;
    scatterChart.data.datasets[0].backgroundColor = newScatterData.map(d => {
        if (d.classification === "Arrecadador") return 'rgba(255, 123, 0, 0.85)';
        if (d.classification === "Salva-Vidas") return 'rgba(0, 230, 118, 0.85)';
        return 'rgba(0, 240, 255, 0.85)';
    }),
    scatterChart.data.datasets[0].borderColor = newScatterData.map(d => {
        if (d.classification === "Arrecadador") return 'var(--color-orange)';
        if (d.classification === "Salva-Vidas") return 'var(--color-green)';
        return 'var(--color-cyan)';
    }),
    scatterChart.update();

    // Atualizar Bar Chart (Top 7)
    const newTopRadares = [...filteredRadares]
        .sort((a, b) => b.multas_anuais - a.multas_anuais)
        .slice(0, 7);

    topRadarsChart.data.labels = newTopRadares.map(r => r.id);
    topRadarsChart.data.datasets[0].data = newTopRadares.map(r => Math.round(r.multas_anuais / 100));
    topRadarsChart.data.datasets[1].data = newTopRadares.map(r => r.acidentes_3anos);
    topRadarsChart.update();

    // 2. Filtrar dados de acidentes para o Donut Chart
    const filteredAcidentes = ACIDENTES.filter(ac => {
        if (filterCidade !== "all" && ac.cidade !== filterCidade) return false;
        if (filterAve !== "all" && ac.avenida !== filterAve) return false;
        return true;
    });

    const fatalCount = filteredAcidentes.filter(a => a.severidade === "Fatal").length;
    const injuryCount = filteredAcidentes.filter(a => a.severidade === "Com Vítima").length;
    const materialCount = filteredAcidentes.filter(a => a.severidade === "Danos Materiais").length;
    const totalAcc = filteredAcidentes.length || 1; // evitar divisão por zero

    document.getElementById("txt-fatal-p").innerText = `${((fatalCount/totalAcc)*100).toFixed(1)}% (${fatalCount})`;
    document.getElementById("txt-vitima-p").innerText = `${((injuryCount/totalAcc)*100).toFixed(1)}% (${injuryCount})`;
    document.getElementById("txt-material-p").innerText = `${((materialCount/totalAcc)*100).toFixed(1)}% (${materialCount})`;

    severityChart.data.datasets[0].data = [fatalCount, injuryCount, materialCount];
    severityChart.update();
}

// ==========================================================================
// DYNAMIC TRAFFIC POLICY SIMULATOR
// ==========================================================================

function setStrategy(strategy) {
    simStrategy = strategy;
    
    document.getElementById("strat-seguranca").classList.remove("active");
    document.getElementById("strat-arrecadacao").classList.remove("active");
    
    if (strategy === "seguranca") {
        document.getElementById("strat-seguranca").classList.add("active");
    } else {
        document.getElementById("strat-arrecadacao").classList.add("active");
    }

    updateSimulation();
}

function updateSimulation() {
    simSpeedLimit = parseInt(document.getElementById("sim-speed-limit").value);
    simTolerance = parseInt(document.getElementById("sim-tolerance").value);
    
    document.getElementById("val-sim-speed").innerText = `${simSpeedLimit} km/h`;
    document.getElementById("val-sim-tolerance").innerText = `+${simTolerance} km/h`;

    // Dynamic scale base calculations based on filtered subset
    const filterCidade = document.getElementById("filter-cidade").value;
    const filterAve = document.getElementById("filter-avenida").value;
    const filterClass = document.getElementById("filter-classificacao").value;

    const filteredRadares = RADARES.filter(rad => {
        if (filterCidade !== "all" && rad.cidade !== filterCidade) return false;
        if (filterAve !== "all" && rad.avenida !== filterAve) return false;
        if (filterClass !== "all" && rad.classificacao !== filterClass) return false;
        return true;
    });

    const filteredAcidentes = ACIDENTES.filter(ac => {
        if (filterCidade !== "all" && ac.cidade !== filterCidade) return false;
        if (filterAve !== "all" && ac.avenida !== filterAve) return false;
        return true;
    });

    // Set scale-independent bases
    const baseMultas = filteredRadares.reduce((acc, rad) => acc + rad.multas_anuais, 0) || 1000;
    const baseFaturamento = filteredRadares.reduce((acc, rad) => acc + rad.faturamento_estimado, 0) || 200000;
    const baseMortes = filteredAcidentes.filter(ac => ac.severidade === "Fatal").length || 1;
    const baseAprovacao = 65;

    let faturamentoProjetado = baseFaturamento;
    let mortesProjetadas = baseMortes;
    let aprovacaoProjetada = baseAprovacao;

    // --- FATURAMENTO (MULTAS) ---
    if (simSpeedLimit === 40) {
        faturamentoProjetado *= 1.45;
    } else if (simSpeedLimit === 60) {
        faturamentoProjetado *= 0.70;
    }

    const deltaTolerance = 7 - simTolerance;
    if (deltaTolerance > 0) {
        faturamentoProjetado *= (1 + (deltaTolerance * 0.16));
    } else {
        faturamentoProjetado *= (1 + (deltaTolerance * 0.08));
    }

    if (simStrategy === "arrecadacao") {
        faturamentoProjetado *= 1.55;
    } else {
        faturamentoProjetado *= 0.75;
    }

    // --- ÓBITOS ---
    if (simSpeedLimit === 40) {
        mortesProjetadas *= 0.55;
    } else if (simSpeedLimit === 60) {
        mortesProjetadas *= 1.40;
    }

    if (simTolerance <= 4) {
        mortesProjetadas *= 0.92;
    } else if (simTolerance >= 9) {
        mortesProjetadas *= 1.05;
    }

    if (simStrategy === "seguranca") {
        mortesProjetadas *= 0.65;
    } else {
        mortesProjetadas *= 1.05;
    }

    // --- APROVAÇÃO ---
    if (simTolerance <= 4) {
        aprovacaoProjetada -= 25;
    } else if (simTolerance >= 9) {
        aprovacaoProjetada += 5;
    }

    if (simSpeedLimit === 40) {
        aprovacaoProjetada -= 15;
    } else if (simSpeedLimit === 60) {
        aprovacaoProjetada += 10;
    }

    if (simStrategy === "arrecadacao") {
        aprovacaoProjetada -= 30;
    } else {
        aprovacaoProjetada += 15;
    }

    aprovacaoProjetada = Math.max(5, Math.min(95, Math.round(aprovacaoProjetada)));
    mortesProjetadas = Math.max(1, Math.round(mortesProjetadas));

    // Update Simulator Outputs HTML
    document.getElementById("out-sim-revenue").innerText = `R$ ${(faturamentoProjetado / 1000000).toFixed(1)} M`;
    const deltaRevPercent = Math.round(((faturamentoProjetado - baseFaturamento) / baseFaturamento) * 100);
    const deltaRevEl = document.getElementById("delta-revenue");
    if (deltaRevPercent > 0) {
        deltaRevEl.innerText = `+${deltaRevPercent}% vs. Base`;
        deltaRevEl.className = "sim-box-delta delta-negative";
    } else if (deltaRevPercent < 0) {
        deltaRevEl.innerText = `${deltaRevPercent}% vs. Base`;
        deltaRevEl.className = "sim-box-delta delta-positive";
    } else {
        deltaRevEl.innerText = "Estável";
        deltaRevEl.className = "sim-box-delta delta-neutral";
    }

    document.getElementById("out-sim-fatalities").innerText = mortesProjetadas;
    const deltaFatPercent = Math.round(((mortesProjetadas - baseMortes) / baseMortes) * 100);
    const deltaFatEl = document.getElementById("delta-fatalities");
    if (deltaFatPercent > 0) {
        deltaFatEl.innerText = `+${deltaFatPercent}% óbitos`;
        deltaFatEl.className = "sim-box-delta delta-negative";
    } else if (deltaFatPercent < 0) {
        deltaFatEl.innerText = `${deltaFatPercent}% óbitos`;
        deltaFatEl.className = "sim-box-delta delta-positive";
    } else {
        deltaFatEl.innerText = "Estável";
        deltaFatEl.className = "sim-box-delta delta-neutral";
    }

    document.getElementById("out-sim-approval").innerText = `${aprovacaoProjetada}%`;
    const deltaAppEl = document.getElementById("delta-approval");
    if (aprovacaoProjetada >= 70) {
        deltaAppEl.innerText = "Apoio Popular Alto";
        deltaAppEl.className = "sim-box-delta delta-positive";
    } else if (aprovacaoProjetada <= 40) {
        deltaAppEl.innerText = "Crise Política / Rejeição";
        deltaAppEl.className = "sim-box-delta delta-negative";
    } else {
        deltaAppEl.innerText = "Apoio Popular Estável";
        deltaAppEl.className = "sim-box-delta delta-neutral";
    }

    const outVerdict = document.getElementById("out-sim-verdict");
    const outDesc = document.getElementById("out-sim-desc");
    
    if (simStrategy === "arrecadacao" && simTolerance <= 5 && simSpeedLimit <= 50) {
        outVerdict.innerText = "Indústria da Multa";
        outVerdict.className = "sim-box-val text-orange";
        outDesc.innerText = "Foco financeiro agressivo. Alta arrecadação e altíssima rejeição pública devido a armadilhas de velocidade.";
    } else if (simStrategy === "seguranca" && simSpeedLimit === 40) {
        outVerdict.innerText = "Prevenção Severa";
        outVerdict.className = "sim-box-val text-green";
        outDesc.innerText = "Salva muitas vidas, porém o tráfego fica excessivamente lento, gerando reclamações moderadas da população.";
    } else if (simStrategy === "seguranca" && simSpeedLimit === 50 && simTolerance >= 6) {
        outVerdict.innerText = "Segurança Equilibrada";
        outVerdict.className = "sim-box-val text-cyan";
        outDesc.innerText = "A política ideal. Reduz consideravelmente as mortes, arrecada apenas o necessário e mantém excelente apoio público.";
    } else if (simSpeedLimit === 60 && simStrategy === "arrecadacao") {
        outVerdict.innerText = "Omissão Perigosa";
        outVerdict.className = "sim-box-val text-red";
        outDesc.innerText = "Velocidades altas aumentam as mortes na rodovia, enquanto os radares servem apenas para arrecadar em retas rápidas.";
    } else {
        outVerdict.innerText = "Equilibrada (Atual)";
        outVerdict.className = "sim-box-val text-cyan";
        outDesc.innerText = "A política padrão combina elementos de segurança com arrecadação estável para a AMC.";
    }
}
