// ==========================================================================
// DATASETS: RADARES & ACIDENTES (DADOS DO CEARÁ)
// ==========================================================================

let RADARES = [
    {"id": "RAD-CE-001", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "localizacao": "Próximo ao Shopping Via Sul", "lat": -3.763714, "lng": -38.481802, "velocidade_limite": 60, "multas_anuais": 16151, "faturamento_estimado": 3149445, "classificacao": "Arrecadador", "descricao": "Instalado logo após a descida do viaduto em reta de fluxo livre de alta velocidade. Captura motoristas em velocidade de cruzeiro."},
    {"id": "RAD-CE-002", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "localizacao": "Cruzamento com Av. Oliveira Paiva", "lat": -3.756714, "lng": -38.485802, "velocidade_limite": 50, "multas_anuais": 22082, "faturamento_estimado": 4305990, "classificacao": "Salva-Vidas", "descricao": "Cruzamento congestionado com tráfego intenso de pedestres e conversões perigosas. Reduziu colisões laterais graves no local."},
    {"id": "RAD-CE-003", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "localizacao": "Próximo ao Campus do Pici (UFC)", "lat": -3.741283, "lng": -38.586998, "velocidade_limite": 50, "multas_anuais": 33345, "faturamento_estimado": 6502275, "classificacao": "Salva-Vidas", "descricao": "Zona de tráfego universitário intenso e travessia frequente de estudantes. Ponto crítico para redução de velocidade."},
    {"id": "RAD-CE-004", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "localizacao": "Cruzamento com Terminal Antônio Bezerra", "lat": -3.738783, "lng": -38.598498, "velocidade_limite": 50, "multas_anuais": 45607, "faturamento_estimado": 8893365, "classificacao": "Salva-Vidas", "descricao": "Ponto crítico de segurança devido ao tráfego pesado de ônibus e movimentação massiva de pedestres que acessam o terminal."},
    {"id": "RAD-CE-005", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "localizacao": "Próximo ao Marina Park", "lat": -3.710801, "lng": -38.562601, "velocidade_limite": 50, "multas_anuais": 16855, "faturamento_estimado": 3286725, "classificacao": "Arrecadador", "descricao": "Instalado em reta plana à beira-mar com poucas travessias. Faturamento elevado devido à tendência natural de aceleração dos veículos."},
    {"id": "RAD-CE-006", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "localizacao": "Cruzamento com Av. Pasteur", "lat": -3.701301, "lng": -38.587101, "velocidade_limite": 50, "multas_anuais": 25308, "faturamento_estimado": 4935060, "classificacao": "Salva-Vidas", "descricao": "Protege a travessia de ciclistas e moradores em cruzamento crítico de acesso aos bairros populares do entorno."},
    {"id": "RAD-CE-007", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "localizacao": "Cruzamento com Av. Domingos Olímpio", "lat": -3.733988, "lng": -38.524358, "velocidade_limite": 50, "multas_anuais": 30352, "faturamento_estimado": 5918640, "classificacao": "Misto", "descricao": "Controla velocidade e invasão de faixas em cruzamento arterial no centro da cidade, registrando sinistralidade moderada."},
    {"id": "RAD-CE-008", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "localizacao": "Próximo à descida do Viaduto da BR-116", "lat": -3.747488, "lng": -38.525858, "velocidade_limite": 60, "multas_anuais": 25766, "faturamento_estimado": 5024370, "classificacao": "Arrecadador", "descricao": "Ponto de transição rápida de fluxo da rodovia federal BR-116 para a avenida municipal, resultando em altos registros de infrações."},
    {"id": "RAD-CE-009", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "localizacao": "Próximo ao North Shopping", "lat": -3.733256, "lng": -38.553423, "velocidade_limite": 50, "multas_anuais": 35995, "faturamento_estimado": 7019025, "classificacao": "Misto", "descricao": "Avenida com corredor BRT. O radar fiscaliza limite de velocidade geral e invasões de faixas exclusivas em área comercial densa."},
    {"id": "RAD-CE-010", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "localizacao": "Cruzamento com Rua Padre Anchieta", "lat": -3.731256, "lng": -38.541423, "velocidade_limite": 50, "multas_anuais": 13679, "faturamento_estimado": 2667405, "classificacao": "Salva-Vidas", "descricao": "Localizado em trecho com escolas e templos religiosos. Baixo volume de autuações, mas alta eficácia na contenção de atropelamentos."},
    {"id": "RAD-CE-011", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "localizacao": "Próximo ao Terminal do Siqueira", "lat": -3.784543, "lng": -38.584558, "velocidade_limite": 50, "multas_anuais": 44172, "faturamento_estimado": 8613540, "classificacao": "Salva-Vidas", "descricao": "Área de extrema criticidade. Alto fluxo de ônibus, pedestres nas calçadas e mototaxistas. Proteção direta à integridade física."},
    {"id": "RAD-CE-012", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "localizacao": "Entroncamento com Av. Perimetral", "lat": -3.800043, "lng": -38.595558, "velocidade_limite": 50, "multas_anuais": 30085, "faturamento_estimado": 5866575, "classificacao": "Salva-Vidas", "descricao": "Interseção complexa com alto fluxo de caminhões e motos na periferia. Indispensável para prevenir colisões por conversões proibidas."},
    {"id": "RAD-CE-013", "cidade": "Fortaleza", "avenida": "BR-116", "localizacao": "Curva da Messejana - km 4", "lat": -3.868098, "lng": -38.487262, "velocidade_limite": 60, "multas_anuais": 55000, "faturamento_estimado": 10725000, "classificacao": "Salva-Vidas", "descricao": "Curva fechada em rodovia de tráfego intenso. Histórico de capotamentos graves de caminhões. Alta multa e alta redução de sinistros."},
    {"id": "RAD-CE-014", "cidade": "Fortaleza", "avenida": "BR-116", "localizacao": "Trecho Aeroporto - km 2", "lat": -3.838098, "lng": -38.504261, "velocidade_limite": 80, "multas_anuais": 40313, "faturamento_estimado": 7861035, "classificacao": "Arrecadador", "descricao": "Reta plana de fluxo rápido em rodovia federal. O radar atua no limite de 80km/h com baixíssima taxa de acidentes no entorno imediato."},
    {"id": "RAD-CE-025", "cidade": "Fortaleza", "avenida": "Av. Santos Dumont", "localizacao": "Cruzamento com Av. Virgílio Távora", "lat": -3.739655, "lng": -38.488089, "velocidade_limite": 50, "multas_anuais": 34293, "faturamento_estimado": 6687135, "classificacao": "Misto", "descricao": "Localizado no coração financeiro da cidade. Controla velocidade e travessia de pedestres em cruzamento de alto padrão."},
    {"id": "RAD-CE-026", "cidade": "Fortaleza", "avenida": "Av. Senador Carlos Jereissati", "localizacao": "Acesso ao Aeroporto Pinto Martins", "lat": -3.785141, "lng": -38.496973, "velocidade_limite": 60, "multas_anuais": 13802, "faturamento_estimado": 2691390, "classificacao": "Arrecadador", "descricao": "Instalado em via rápida de acesso ao terminal aeroportuário. Captura turistas e moradores distraídos a caminho do embarque."},
    {"id": "RAD-CE-027", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "localizacao": "Cruzamento com Av. Dom Manuel", "lat": -3.734581, "lng": -38.521325, "velocidade_limite": 50, "multas_anuais": 13591, "faturamento_estimado": 2650245, "classificacao": "Salva-Vidas", "descricao": "Ponto de passagem crítico com alto tráfego comercial e travessia urbana. Historicamente propenso a colisões entre automóveis e ônibus."},
    {"id": "RAD-CE-015", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero", "localizacao": "Próximo ao Cariri Shopping", "lat": -7.214701, "lng": -39.32377, "velocidade_limite": 60, "multas_anuais": 12224, "faturamento_estimado": 2383680, "classificacao": "Misto", "descricao": "Monitora principal artéria comercial do Cariri, garantindo velocidade segura em zona de alto tráfego de consumidores."},
    {"id": "RAD-CE-016", "cidade": "Juazeiro do Norte", "avenida": "Av. Leão Sampaio", "localizacao": "Divisa com Barbalha", "lat": -7.246064, "lng": -39.322259, "velocidade_limite": 60, "multas_anuais": 18816, "faturamento_estimado": 3669120, "classificacao": "Arrecadador", "descricao": "Reta longa de descida na rodovia de ligação intermunicipal. Alto volume de multas devido à declividade natural da via."},
    {"id": "RAD-CE-028", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "localizacao": "Próximo ao Novo Juazeiro", "lat": -7.22275, "lng": -39.324233, "velocidade_limite": 50, "multas_anuais": 20475, "faturamento_estimado": 3992625, "classificacao": "Misto", "descricao": "Avenida urbana residencial e universitária. Controla a velocidade de veículos de passeio e protege acessos locais."},
    {"id": "RAD-CE-029", "cidade": "Juazeiro do Norte", "avenida": "Av. Virgílio Távora", "localizacao": "Trecho de acesso ao Aeroporto Regional", "lat": -7.212021, "lng": -39.296425, "velocidade_limite": 60, "multas_anuais": 8899, "faturamento_estimado": 1735305, "classificacao": "Arrecadador", "descricao": "Instalado em trecho retilíneo de acesso rápido. Pouca sinistralidade no entorno, mas alta incidência de multas."},
    {"id": "RAD-CE-030", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "localizacao": "Cruzamento central", "lat": -7.206089, "lng": -39.317879, "velocidade_limite": 40, "multas_anuais": 9924, "faturamento_estimado": 1935180, "classificacao": "Salva-Vidas", "descricao": "Instalado em área comercial densa com alto fluxo de pedestres e romeiros. Essencial para a redução de atropelamentos no centro."},
    {"id": "RAD-CE-017", "cidade": "Sobral", "avenida": "Av. Dom José", "localizacao": "Centro de Sobral", "lat": -3.689675, "lng": -40.349407, "velocidade_limite": 50, "multas_anuais": 17215, "faturamento_estimado": 3356925, "classificacao": "Salva-Vidas", "descricao": "Instalado no centro de Sobral. Velocidade restrita devido à intensa circulação de pedestres, ciclistas e tráfego local."},
    {"id": "RAD-CE-018", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "localizacao": "Próximo à Fábrica Grendene", "lat": -3.714032, "lng": -40.334972, "velocidade_limite": 50, "multas_anuais": 14115, "faturamento_estimado": 2752425, "classificacao": "Misto", "descricao": "Ponto de alto tráfego nos turnos operários da fábrica. Controla velocidade e travessia massiva de trabalhadores."},
    {"id": "RAD-CE-031", "cidade": "Sobral", "avenida": "Av. John Sanford", "localizacao": "Próximo ao bairro Junco", "lat": -3.658037, "lng": -40.377209, "velocidade_limite": 50, "multas_anuais": 20644, "faturamento_estimado": 4025580, "classificacao": "Salva-Vidas", "descricao": "Protege pedestres e ciclistas em via que conecta bairros populosos de Sobral, com histórico expressivo de colisões."},
    {"id": "RAD-CE-032", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "localizacao": "Próximo ao Sobral Shopping", "lat": -3.682, "lng": -40.3415, "velocidade_limite": 50, "multas_anuais": 22180, "faturamento_estimado": 4325100, "classificacao": "Misto", "descricao": "Controla velocidade em via de ligação de comércio nobre e polos de saúde da cidade."},
    {"id": "RAD-CE-033", "cidade": "Sobral", "avenida": "Av. Dr. Guarany", "localizacao": "Próximo ao Arco de Sobral", "lat": -3.681221, "lng": -40.339572, "velocidade_limite": 50, "multas_anuais": 16701, "faturamento_estimado": 3256695, "classificacao": "Arrecadador", "descricao": "Trecho de pista dupla com ampla visibilidade. Alta taxa de multas por limite excedido em descida reta suave."},
    {"id": "RAD-CE-019", "cidade": "Caucaia", "avenida": "Rodovia CE-085", "localizacao": "Trecho Km 5 - Caucaia", "lat": -3.705172, "lng": -38.933246, "velocidade_limite": 60, "multas_anuais": 29479, "faturamento_estimado": 5748405, "classificacao": "Arrecadador", "descricao": "Localizado logo após a saída de aclive/túnel em via rápida que liga à zona turística do Cumbuco. Alto índice de infrações de velocidade."},
    {"id": "RAD-CE-020", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "localizacao": "Centro de Caucaia", "lat": -3.7315, "lng": -38.652, "velocidade_limite": 50, "multas_anuais": 22023, "faturamento_estimado": 4294485, "classificacao": "Salva-Vidas", "descricao": "Via de acesso central. Protege travessia de pedestres e comércio, com histórico expressivo de acidentes antes da instalação."},
    {"id": "RAD-CE-034", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "localizacao": "Km 10 - Tabapuá", "lat": -3.741263, "lng": -38.601957, "velocidade_limite": 60, "multas_anuais": 16251, "faturamento_estimado": 3168945, "classificacao": "Misto", "descricao": "Trecho rodoviário densamente povoado em Caucaia. Controla a velocidade no conflito de trânsito rodoviário e local."},
    {"id": "RAD-CE-035", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "localizacao": "Próximo à Praça da Câmara", "lat": -3.7255, "lng": -38.657, "velocidade_limite": 50, "multas_anuais": 13787, "faturamento_estimado": 2688465, "classificacao": "Salva-Vidas", "descricao": "Posicionado em área governamental e escolar. Foco exclusivo na moderação de velocidade para a travessia de pedestres."},
    {"id": "RAD-CE-036", "cidade": "Caucaia", "avenida": "Av. Central", "localizacao": "Entrada de Icaraí", "lat": -3.742267, "lng": -38.602683, "velocidade_limite": 60, "multas_anuais": 18797, "faturamento_estimado": 3665415, "classificacao": "Arrecadador", "descricao": "Posicionado em reta de descida de acesso à praia. Aplica alto índice de penalidades nos períodos de fim de semana."},
    {"id": "RAD-CE-021", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch", "localizacao": "Próximo ao acesso da Ceasa", "lat": -3.840032, "lng": -38.583882, "velocidade_limite": 60, "multas_anuais": 34741, "faturamento_estimado": 6774495, "classificacao": "Arrecadador", "descricao": "Posicionado em reta rápida de forte tráfego de caminhões de carga e ônibus. Faturamento elevado em trecho plano."},
    {"id": "RAD-CE-022", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "localizacao": "Centro de Maracanaú", "lat": -3.851557, "lng": -38.644535, "velocidade_limite": 50, "multas_anuais": 6352, "faturamento_estimado": 1238640, "classificacao": "Misto", "descricao": "Controla velocidade em via coletora no centro, com histórico moderado de colisões laterais em cruzamentos menores."},
    {"id": "RAD-CE-037", "cidade": "Maracanaú", "avenida": "Av. IV", "localizacao": "Próximo ao Jereissati I", "lat": -3.877474, "lng": -38.622359, "velocidade_limite": 50, "multas_anuais": 15066, "faturamento_estimado": 2937870, "classificacao": "Salva-Vidas", "descricao": "Instalado em avenida de alta circulação de bicicletas e pedestres no principal conjunto habitacional da cidade."},
    {"id": "RAD-CE-038", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "localizacao": "Distrito Industrial I", "lat": -3.869458, "lng": -38.615848, "velocidade_limite": 60, "multas_anuais": 27858, "faturamento_estimado": 5432310, "classificacao": "Misto", "descricao": "Localizado em via com tráfego de carretas e maquinários pesados. Previne acidentes de proporções severas."},
    {"id": "RAD-CE-039", "cidade": "Maracanaú", "avenida": "Av. Dr. Almir Pinto", "localizacao": "Acesso a Maranguape", "lat": -3.891, "lng": -38.651, "velocidade_limite": 60, "multas_anuais": 13106, "faturamento_estimado": 2555670, "classificacao": "Arrecadador", "descricao": "Instalado em trecho plano de aceração que divide os municípios. Registra alto volume de excesso de velocidade."},
    {"id": "RAD-CE-023", "cidade": "Rodovias", "avenida": "Rodovia CE-040", "localizacao": "Trecho Km 22 - Aquiraz", "lat": -3.95545, "lng": -38.384, "velocidade_limite": 80, "multas_anuais": 16964, "faturamento_estimado": 3307980, "classificacao": "Arrecadador", "descricao": "Instalado em reta longa de descida rodoviária em direção ao litoral leste. Pouco histórico de colisões, alta captação de excesso."},
    {"id": "RAD-CE-024", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "localizacao": "Trecho Km 40 - Horizonte", "lat": -4.092, "lng": -38.508, "velocidade_limite": 80, "multas_anuais": 55000, "faturamento_estimado": 10725000, "classificacao": "Salva-Vidas", "descricao": "Rodovia federal cortando perímetro urbano movimentado. Histórico crítico de atropelamentos severos de moradores locais."},
    {"id": "RAD-CE-040", "cidade": "Rodovias", "avenida": "Rodovia CE-040", "localizacao": "Trecho Km 15 - Eusébio", "lat": -3.87595, "lng": -38.441, "velocidade_limite": 80, "multas_anuais": 27529, "faturamento_estimado": 5368155, "classificacao": "Arrecadador", "descricao": "Reta plana de rodovia com múltiplas faixas. Monitoramento estrito com baixo índice de sinistros graves reportados."},
    {"id": "RAD-CE-041", "cidade": "Rodovias", "avenida": "Rodovia CE-085", "localizacao": "Trecho Km 35 - São Gonçalo", "lat": -3.619, "lng": -38.891, "velocidade_limite": 80, "multas_anuais": 24146, "faturamento_estimado": 4708470, "classificacao": "Arrecadador", "descricao": "Trecho retilíneo de tráfego portuário e turístico (acesso a Jericoacoara/Pecém). Alto volume de autuações."},
    {"id": "RAD-CE-042", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "localizacao": "Trecho Km 25 - Croatá", "lat": -3.731, "lng": -38.784, "velocidade_limite": 80, "multas_anuais": 31095, "faturamento_estimado": 6063525, "classificacao": "Misto", "descricao": "Área de passagem urbana de pequeno distrito. Controla a velocidade em interseção de pedestres."},
    {"id": "RAD-CE-043", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "localizacao": "Trecho Km 18 - Pacatuba", "lat": -3.992, "lng": -38.618, "velocidade_limite": 60, "multas_anuais": 20501, "faturamento_estimado": 3997695, "classificacao": "Salva-Vidas", "descricao": "Controla velocidade em descida sinuosa de rodovia estadual com alto tráfego. Reduziu capotamentos no local."}
];

let ACIDENTES = [
    {"id": "AC-001", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.763182, "lng": -38.482102, "data": "2024-04-14"},
    {"id": "AC-002", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.763092, "lng": -38.482173, "data": "2024-02-02"},
    {"id": "AC-003", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.756522, "lng": -38.485919, "data": "2024-07-22"},
    {"id": "AC-004", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.756213, "lng": -38.486097, "data": "2025-08-26"},
    {"id": "AC-005", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.757328, "lng": -38.485444, "data": "2025-12-15"},
    {"id": "AC-006", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.756937, "lng": -38.48567, "data": "2024-04-14"},
    {"id": "AC-007", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.756603, "lng": -38.485854, "data": "2024-09-27"},
    {"id": "AC-008", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.756201, "lng": -38.486108, "data": "2024-03-21"},
    {"id": "AC-009", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.757303, "lng": -38.485468, "data": "2025-08-14"},
    {"id": "AC-010", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.756802, "lng": -38.485767, "data": "2024-03-22"},
    {"id": "AC-011", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.756106, "lng": -38.486159, "data": "2025-10-12"},
    {"id": "AC-012", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.756563, "lng": -38.485889, "data": "2025-12-19"},
    {"id": "AC-013", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.75625, "lng": -38.486083, "data": "2025-06-30"},
    {"id": "AC-014", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.75657, "lng": -38.485894, "data": "2024-08-12"},
    {"id": "AC-015", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.756114, "lng": -38.48614, "data": "2024-02-02"},
    {"id": "AC-016", "cidade": "Fortaleza", "avenida": "Av. Washington Soares", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.756409, "lng": -38.485975, "data": "2024-11-18"},
    {"id": "AC-017", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.741216, "lng": -38.587339, "data": "2024-05-26"},
    {"id": "AC-018", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.741329, "lng": -38.586772, "data": "2025-08-21"},
    {"id": "AC-019", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.741378, "lng": -38.586519, "data": "2025-06-05"},
    {"id": "AC-020", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.741428, "lng": -38.586393, "data": "2025-10-04"},
    {"id": "AC-021", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.741395, "lng": -38.586443, "data": "2025-01-25"},
    {"id": "AC-022", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.741192, "lng": -38.587391, "data": "2024-01-12"},
    {"id": "AC-023", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.741258, "lng": -38.58713, "data": "2025-10-18"},
    {"id": "AC-024", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.741349, "lng": -38.586737, "data": "2024-09-26"},
    {"id": "AC-025", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.741136, "lng": -38.587612, "data": "2025-10-02"},
    {"id": "AC-026", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.7414, "lng": -38.586477, "data": "2025-01-17"},
    {"id": "AC-027", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.741195, "lng": -38.587451, "data": "2024-01-01"},
    {"id": "AC-028", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.741205, "lng": -38.587408, "data": "2024-11-10"},
    {"id": "AC-029", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.741322, "lng": -38.586771, "data": "2024-03-28"},
    {"id": "AC-030", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.741139, "lng": -38.587647, "data": "2024-05-08"},
    {"id": "AC-031", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.741362, "lng": -38.586595, "data": "2025-06-24"},
    {"id": "AC-032", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.741198, "lng": -38.587356, "data": "2025-12-07"},
    {"id": "AC-033", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.741342, "lng": -38.58672, "data": "2025-03-24"},
    {"id": "AC-034", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.7388, "lng": -38.598358, "data": "2024-01-22"},
    {"id": "AC-035", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.738738, "lng": -38.598719, "data": "2025-10-08"},
    {"id": "AC-036", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.738801, "lng": -38.598405, "data": "2024-03-13"},
    {"id": "AC-037", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.738829, "lng": -38.598241, "data": "2024-05-15"},
    {"id": "AC-038", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.738627, "lng": -38.599201, "data": "2025-04-29"},
    {"id": "AC-039", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.738732, "lng": -38.598685, "data": "2024-12-28"},
    {"id": "AC-040", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.738867, "lng": -38.598099, "data": "2024-03-03"},
    {"id": "AC-041", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.738841, "lng": -38.598201, "data": "2024-07-15"},
    {"id": "AC-042", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.738877, "lng": -38.598123, "data": "2025-04-18"},
    {"id": "AC-043", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.738949, "lng": -38.597767, "data": "2024-04-10"},
    {"id": "AC-044", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.73896, "lng": -38.597707, "data": "2024-08-30"},
    {"id": "AC-045", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.738882, "lng": -38.598093, "data": "2024-03-01"},
    {"id": "AC-046", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.738796, "lng": -38.598455, "data": "2024-10-19"},
    {"id": "AC-047", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.738954, "lng": -38.597738, "data": "2025-11-08"},
    {"id": "AC-048", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.738744, "lng": -38.598656, "data": "2025-08-16"},
    {"id": "AC-049", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.738767, "lng": -38.598587, "data": "2025-08-21"},
    {"id": "AC-050", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.738945, "lng": -38.597766, "data": "2025-06-04"},
    {"id": "AC-051", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.738829, "lng": -38.59832, "data": "2025-02-17"},
    {"id": "AC-052", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.738944, "lng": -38.597787, "data": "2024-02-10"},
    {"id": "AC-053", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.738693, "lng": -38.598855, "data": "2024-11-19"},
    {"id": "AC-054", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.738737, "lng": -38.59869, "data": "2024-09-28"},
    {"id": "AC-055", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.738898, "lng": -38.597953, "data": "2024-03-15"},
    {"id": "AC-056", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.73868, "lng": -38.59901, "data": "2024-03-16"},
    {"id": "AC-057", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.738685, "lng": -38.598919, "data": "2024-03-11"},
    {"id": "AC-058", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.738721, "lng": -38.598825, "data": "2025-12-21"},
    {"id": "AC-059", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.738954, "lng": -38.597723, "data": "2024-01-09"},
    {"id": "AC-060", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.73867, "lng": -38.598955, "data": "2024-05-17"},
    {"id": "AC-061", "cidade": "Fortaleza", "avenida": "Av. Mister Hull", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.738933, "lng": -38.59779, "data": "2024-10-05"},
    {"id": "AC-062", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.710586, "lng": -38.563153, "data": "2025-06-01"},
    {"id": "AC-063", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.701564, "lng": -38.586409, "data": "2024-10-10"},
    {"id": "AC-064", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.701184, "lng": -38.587378, "data": "2024-06-14"},
    {"id": "AC-065", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.701124, "lng": -38.587537, "data": "2024-04-24"},
    {"id": "AC-066", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.701569, "lng": -38.586431, "data": "2024-02-06"},
    {"id": "AC-067", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.701136, "lng": -38.587561, "data": "2024-02-12"},
    {"id": "AC-068", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.701569, "lng": -38.586424, "data": "2025-01-01"},
    {"id": "AC-069", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.701393, "lng": -38.586882, "data": "2025-02-20"},
    {"id": "AC-070", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.701085, "lng": -38.587681, "data": "2024-06-15"},
    {"id": "AC-071", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.701048, "lng": -38.58772, "data": "2024-07-02"},
    {"id": "AC-072", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.701183, "lng": -38.587378, "data": "2024-09-30"},
    {"id": "AC-073", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.701516, "lng": -38.586562, "data": "2025-04-26"},
    {"id": "AC-074", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.70154, "lng": -38.586474, "data": "2024-08-21"},
    {"id": "AC-075", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.701502, "lng": -38.586592, "data": "2024-03-12"},
    {"id": "AC-076", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.701198, "lng": -38.587335, "data": "2025-11-26"},
    {"id": "AC-077", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.701138, "lng": -38.587524, "data": "2024-09-24"},
    {"id": "AC-078", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.701589, "lng": -38.586378, "data": "2025-09-02"},
    {"id": "AC-079", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.701525, "lng": -38.586543, "data": "2025-06-07"},
    {"id": "AC-080", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.701566, "lng": -38.586413, "data": "2025-03-22"},
    {"id": "AC-081", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.701036, "lng": -38.587804, "data": "2025-01-07"},
    {"id": "AC-082", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.701578, "lng": -38.586382, "data": "2024-11-17"},
    {"id": "AC-083", "cidade": "Fortaleza", "avenida": "Av. Leste-Oeste", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.701241, "lng": -38.587226, "data": "2024-11-12"},
    {"id": "AC-084", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.734341, "lng": -38.524394, "data": "2024-07-15"},
    {"id": "AC-085", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.734749, "lng": -38.524435, "data": "2025-09-22"},
    {"id": "AC-086", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.734337, "lng": -38.52441, "data": "2024-10-20"},
    {"id": "AC-087", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.733343, "lng": -38.524287, "data": "2025-04-21"},
    {"id": "AC-088", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.734542, "lng": -38.524409, "data": "2025-11-05"},
    {"id": "AC-089", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.733553, "lng": -38.524297, "data": "2024-04-05"},
    {"id": "AC-090", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.733376, "lng": -38.524279, "data": "2024-07-22"},
    {"id": "AC-091", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.73391, "lng": -38.524353, "data": "2024-03-15"},
    {"id": "AC-092", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.734701, "lng": -38.524445, "data": "2025-05-21"},
    {"id": "AC-093", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.734145, "lng": -38.524373, "data": "2025-03-11"},
    {"id": "AC-094", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.733332, "lng": -38.524273, "data": "2024-02-21"},
    {"id": "AC-095", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.746804, "lng": -38.525779, "data": "2025-11-14"},
    {"id": "AC-096", "cidade": "Fortaleza", "avenida": "Av. Aguanambi", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.747952, "lng": -38.525923, "data": "2025-09-19"},
    {"id": "AC-097", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.733327, "lng": -38.553845, "data": "2025-04-01"},
    {"id": "AC-098", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.73337, "lng": -38.554027, "data": "2024-09-10"},
    {"id": "AC-099", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.733309, "lng": -38.553679, "data": "2025-10-03"},
    {"id": "AC-100", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.733181, "lng": -38.55305, "data": "2024-10-05"},
    {"id": "AC-101", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.733143, "lng": -38.55271, "data": "2024-08-24"},
    {"id": "AC-102", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.733234, "lng": -38.553262, "data": "2025-02-21"},
    {"id": "AC-103", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.733191, "lng": -38.553025, "data": "2025-02-02"},
    {"id": "AC-104", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.733332, "lng": -38.553915, "data": "2025-01-24"},
    {"id": "AC-105", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.733387, "lng": -38.554182, "data": "2025-03-05"},
    {"id": "AC-106", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.733346, "lng": -38.554024, "data": "2025-05-14"},
    {"id": "AC-107", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.733193, "lng": -38.553052, "data": "2025-11-15"},
    {"id": "AC-108", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.733313, "lng": -38.553772, "data": "2024-05-10"},
    {"id": "AC-109", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.73139, "lng": -38.54215, "data": "2024-03-26"},
    {"id": "AC-110", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.731291, "lng": -38.541569, "data": "2024-09-23"},
    {"id": "AC-111", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.731216, "lng": -38.541222, "data": "2024-10-11"},
    {"id": "AC-112", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.731368, "lng": -38.542094, "data": "2025-04-26"},
    {"id": "AC-113", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.731173, "lng": -38.540976, "data": "2024-08-17"},
    {"id": "AC-114", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.731373, "lng": -38.542057, "data": "2024-09-10"},
    {"id": "AC-115", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.731256, "lng": -38.54136, "data": "2025-04-29"},
    {"id": "AC-116", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.73133, "lng": -38.541897, "data": "2025-01-12"},
    {"id": "AC-117", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.731177, "lng": -38.540923, "data": "2024-06-16"},
    {"id": "AC-118", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.73128, "lng": -38.541545, "data": "2025-08-12"},
    {"id": "AC-119", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.731375, "lng": -38.542193, "data": "2024-03-18"},
    {"id": "AC-120", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.731375, "lng": -38.542093, "data": "2025-12-01"},
    {"id": "AC-121", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.73128, "lng": -38.541557, "data": "2024-12-21"},
    {"id": "AC-122", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.731355, "lng": -38.541967, "data": "2024-01-13"},
    {"id": "AC-123", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.731368, "lng": -38.542089, "data": "2025-10-12"},
    {"id": "AC-124", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.731308, "lng": -38.541818, "data": "2025-06-18"},
    {"id": "AC-125", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.731294, "lng": -38.541676, "data": "2025-05-10"},
    {"id": "AC-126", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.731132, "lng": -38.540757, "data": "2024-09-08"},
    {"id": "AC-127", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.731286, "lng": -38.541531, "data": "2025-04-20"},
    {"id": "AC-128", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.731358, "lng": -38.541969, "data": "2024-11-28"},
    {"id": "AC-129", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.731231, "lng": -38.541214, "data": "2024-10-13"},
    {"id": "AC-130", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.731347, "lng": -38.541997, "data": "2025-06-13"},
    {"id": "AC-131", "cidade": "Fortaleza", "avenida": "Av. Bezerra de Menezes", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.731262, "lng": -38.541531, "data": "2025-07-22"},
    {"id": "AC-132", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.784203, "lng": -38.584329, "data": "2024-01-18"},
    {"id": "AC-133", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.78436, "lng": -38.584442, "data": "2025-11-10"},
    {"id": "AC-134", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.784879, "lng": -38.584782, "data": "2025-07-17"},
    {"id": "AC-135", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.78407, "lng": -38.584221, "data": "2024-08-24"},
    {"id": "AC-136", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.784395, "lng": -38.584438, "data": "2025-12-07"},
    {"id": "AC-137", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.784371, "lng": -38.584444, "data": "2025-06-21"},
    {"id": "AC-138", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.785184, "lng": -38.585021, "data": "2024-08-20"},
    {"id": "AC-139", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.784774, "lng": -38.584709, "data": "2024-10-07"},
    {"id": "AC-140", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.784477, "lng": -38.584509, "data": "2025-10-15"},
    {"id": "AC-141", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.784202, "lng": -38.584317, "data": "2024-10-18"},
    {"id": "AC-142", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.784854, "lng": -38.584771, "data": "2024-09-15"},
    {"id": "AC-143", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.784204, "lng": -38.584329, "data": "2025-05-18"},
    {"id": "AC-144", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.784114, "lng": -38.584251, "data": "2025-07-30"},
    {"id": "AC-145", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.784463, "lng": -38.584491, "data": "2025-03-02"},
    {"id": "AC-146", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.785071, "lng": -38.584934, "data": "2025-01-24"},
    {"id": "AC-147", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.784857, "lng": -38.584788, "data": "2024-11-08"},
    {"id": "AC-148", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.784621, "lng": -38.584603, "data": "2024-07-31"},
    {"id": "AC-149", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.784748, "lng": -38.584697, "data": "2024-06-26"},
    {"id": "AC-150", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.784672, "lng": -38.584665, "data": "2025-04-26"},
    {"id": "AC-151", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.784363, "lng": -38.584435, "data": "2024-03-13"},
    {"id": "AC-152", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.785154, "lng": -38.584989, "data": "2025-11-08"},
    {"id": "AC-153", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.784708, "lng": -38.584675, "data": "2025-10-25"},
    {"id": "AC-154", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.784346, "lng": -38.584405, "data": "2024-06-18"},
    {"id": "AC-155", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.784953, "lng": -38.584839, "data": "2025-03-25"},
    {"id": "AC-156", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.784079, "lng": -38.584223, "data": "2025-05-27"},
    {"id": "AC-157", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.784853, "lng": -38.58478, "data": "2024-11-26"},
    {"id": "AC-158", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.799958, "lng": -38.595488, "data": "2025-08-24"},
    {"id": "AC-159", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.799387, "lng": -38.595083, "data": "2025-08-13"},
    {"id": "AC-160", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.799544, "lng": -38.595189, "data": "2024-10-11"},
    {"id": "AC-161", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.799637, "lng": -38.595273, "data": "2024-04-03"},
    {"id": "AC-162", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.800339, "lng": -38.595758, "data": "2024-06-13"},
    {"id": "AC-163", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.79957, "lng": -38.595235, "data": "2025-07-17"},
    {"id": "AC-164", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.799945, "lng": -38.5955, "data": "2025-02-17"},
    {"id": "AC-165", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.799496, "lng": -38.595155, "data": "2025-04-18"},
    {"id": "AC-166", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.800201, "lng": -38.595661, "data": "2025-10-02"},
    {"id": "AC-167", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.80011, "lng": -38.595611, "data": "2024-10-21"},
    {"id": "AC-168", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.800524, "lng": -38.595889, "data": "2024-09-02"},
    {"id": "AC-169", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.800276, "lng": -38.595711, "data": "2024-04-05"},
    {"id": "AC-170", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.799476, "lng": -38.595169, "data": "2025-10-25"},
    {"id": "AC-171", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.800389, "lng": -38.595805, "data": "2024-10-06"},
    {"id": "AC-172", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.800384, "lng": -38.595798, "data": "2025-07-18"},
    {"id": "AC-173", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.799882, "lng": -38.595453, "data": "2024-03-12"},
    {"id": "AC-174", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.79951, "lng": -38.595189, "data": "2024-09-30"},
    {"id": "AC-175", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.800263, "lng": -38.595703, "data": "2025-08-16"},
    {"id": "AC-176", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.799707, "lng": -38.595306, "data": "2025-05-10"},
    {"id": "AC-177", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.799663, "lng": -38.595285, "data": "2024-11-25"},
    {"id": "AC-178", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.799399, "lng": -38.595098, "data": "2024-08-27"},
    {"id": "AC-179", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.799754, "lng": -38.595351, "data": "2025-01-25"},
    {"id": "AC-180", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.800491, "lng": -38.595883, "data": "2025-05-22"},
    {"id": "AC-181", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.867413, "lng": -38.487644, "data": "2025-03-26"},
    {"id": "AC-182", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.86745, "lng": -38.487614, "data": "2025-02-23"},
    {"id": "AC-183", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.867421, "lng": -38.487658, "data": "2024-12-12"},
    {"id": "AC-184", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.868401, "lng": -38.487093, "data": "2025-11-21"},
    {"id": "AC-185", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.86781, "lng": -38.48743, "data": "2025-07-08"},
    {"id": "AC-186", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.868013, "lng": -38.487298, "data": "2024-08-20"},
    {"id": "AC-187", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.867771, "lng": -38.487454, "data": "2025-03-30"},
    {"id": "AC-188", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.867861, "lng": -38.487406, "data": "2024-02-27"},
    {"id": "AC-189", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.868387, "lng": -38.487099, "data": "2025-02-25"},
    {"id": "AC-190", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.868668, "lng": -38.486941, "data": "2025-09-16"},
    {"id": "AC-191", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.867646, "lng": -38.487525, "data": "2024-05-26"},
    {"id": "AC-192", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.868565, "lng": -38.487005, "data": "2025-04-21"},
    {"id": "AC-193", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.8676, "lng": -38.487531, "data": "2024-12-19"},
    {"id": "AC-194", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.867863, "lng": -38.487396, "data": "2025-04-12"},
    {"id": "AC-195", "cidade": "Fortaleza", "avenida": "BR-116", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.838387, "lng": -38.504087, "data": "2025-01-25"},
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
    {"id": "AC-206", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.734578, "lng": -38.521545, "data": "2025-07-24"},
    {"id": "AC-207", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.734569, "lng": -38.520672, "data": "2024-05-06"},
    {"id": "AC-208", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.734578, "lng": -38.52076, "data": "2025-01-25"},
    {"id": "AC-209", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.734594, "lng": -38.522094, "data": "2025-04-27"},
    {"id": "AC-210", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.734575, "lng": -38.520605, "data": "2024-08-14"},
    {"id": "AC-211", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.734589, "lng": -38.521861, "data": "2025-10-26"},
    {"id": "AC-212", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.73458, "lng": -38.521172, "data": "2025-05-19"},
    {"id": "AC-213", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.734579, "lng": -38.521098, "data": "2025-04-09"},
    {"id": "AC-214", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.734593, "lng": -38.520553, "data": "2025-03-05"},
    {"id": "AC-215", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.734594, "lng": -38.521922, "data": "2025-05-16"},
    {"id": "AC-216", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.734582, "lng": -38.52209, "data": "2024-08-10"},
    {"id": "AC-217", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.734587, "lng": -38.520554, "data": "2025-12-03"},
    {"id": "AC-218", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.734572, "lng": -38.520595, "data": "2025-02-11"},
    {"id": "AC-219", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.734575, "lng": -38.520534, "data": "2024-04-03"},
    {"id": "AC-220", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.734594, "lng": -38.521863, "data": "2024-02-21"},
    {"id": "AC-221", "cidade": "Fortaleza", "avenida": "Av. Heráclito Graça", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.734583, "lng": -38.52156, "data": "2024-07-29"},
    {"id": "AC-222", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.214234, "lng": -39.323769, "data": "2024-12-02"},
    {"id": "AC-223", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -7.214058, "lng": -39.323764, "data": "2024-05-28"},
    {"id": "AC-224", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -7.214239, "lng": -39.323782, "data": "2025-11-07"},
    {"id": "AC-225", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.214553, "lng": -39.323768, "data": "2025-08-25"},
    {"id": "AC-226", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero", "tipo": "Capotamento", "severidade": "Fatal", "lat": -7.214879, "lng": -39.32377, "data": "2025-06-22"},
    {"id": "AC-227", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -7.21461, "lng": -39.323761, "data": "2025-06-09"},
    {"id": "AC-228", "cidade": "Juazeiro do Norte", "avenida": "Av. Leão Sampaio", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -7.245639, "lng": -39.322269, "data": "2025-11-05"},
    {"id": "AC-229", "cidade": "Juazeiro do Norte", "avenida": "Av. Leão Sampaio", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -7.246457, "lng": -39.322247, "data": "2025-05-05"},
    {"id": "AC-230", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.223315, "lng": -39.324244, "data": "2024-03-16"},
    {"id": "AC-231", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -7.222465, "lng": -39.324241, "data": "2024-10-08"},
    {"id": "AC-232", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -7.223243, "lng": -39.32423, "data": "2025-09-03"},
    {"id": "AC-233", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.223137, "lng": -39.324228, "data": "2025-12-19"},
    {"id": "AC-234", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -7.222207, "lng": -39.32424, "data": "2024-08-08"},
    {"id": "AC-235", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.223478, "lng": -39.324243, "data": "2025-02-12"},
    {"id": "AC-236", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -7.222866, "lng": -39.324222, "data": "2025-01-18"},
    {"id": "AC-237", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.222178, "lng": -39.32424, "data": "2024-03-28"},
    {"id": "AC-238", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -7.222629, "lng": -39.32423, "data": "2025-07-23"},
    {"id": "AC-239", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.221975, "lng": -39.324229, "data": "2025-02-24"},
    {"id": "AC-240", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -7.223304, "lng": -39.324235, "data": "2024-10-21"},
    {"id": "AC-241", "cidade": "Juazeiro do Norte", "avenida": "Av. Castelo Branco", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.223063, "lng": -39.32423, "data": "2024-06-07"},
    {"id": "AC-242", "cidade": "Juazeiro do Norte", "avenida": "Av. Virgílio Távora", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -7.212021, "lng": -39.295725, "data": "2025-01-11"},
    {"id": "AC-243", "cidade": "Juazeiro do Norte", "avenida": "Av. Virgílio Távora", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.212033, "lng": -39.296169, "data": "2025-07-28"},
    {"id": "AC-244", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.205578, "lng": -39.317887, "data": "2025-09-15"},
    {"id": "AC-245", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.205414, "lng": -39.317873, "data": "2024-10-06"},
    {"id": "AC-246", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.206368, "lng": -39.317886, "data": "2024-07-04"},
    {"id": "AC-247", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.20561, "lng": -39.317882, "data": "2025-10-10"},
    {"id": "AC-248", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.205977, "lng": -39.317874, "data": "2025-03-05"},
    {"id": "AC-249", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -7.206256, "lng": -39.317884, "data": "2025-08-04"},
    {"id": "AC-250", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -7.206806, "lng": -39.317884, "data": "2024-02-20"},
    {"id": "AC-251", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.206338, "lng": -39.317872, "data": "2025-09-13"},
    {"id": "AC-252", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -7.206345, "lng": -39.31789, "data": "2024-12-19"},
    {"id": "AC-253", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.206353, "lng": -39.31788, "data": "2025-06-23"},
    {"id": "AC-254", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -7.206168, "lng": -39.317865, "data": "2024-02-26"},
    {"id": "AC-255", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.205809, "lng": -39.317866, "data": "2024-09-18"},
    {"id": "AC-256", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.206221, "lng": -39.31789, "data": "2024-06-28"},
    {"id": "AC-257", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -7.205638, "lng": -39.317887, "data": "2025-11-15"},
    {"id": "AC-258", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -7.205995, "lng": -39.317885, "data": "2025-03-22"},
    {"id": "AC-259", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -7.205344, "lng": -39.317867, "data": "2025-03-15"},
    {"id": "AC-260", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.206678, "lng": -39.317869, "data": "2025-02-18"},
    {"id": "AC-261", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -7.205796, "lng": -39.317869, "data": "2025-04-16"},
    {"id": "AC-262", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -7.205345, "lng": -39.317882, "data": "2024-09-06"},
    {"id": "AC-263", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -7.206438, "lng": -39.317888, "data": "2024-12-13"},
    {"id": "AC-264", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -7.205454, "lng": -39.31787, "data": "2025-06-27"},
    {"id": "AC-265", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.206831, "lng": -39.317873, "data": "2024-08-29"},
    {"id": "AC-266", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -7.205854, "lng": -39.317876, "data": "2025-11-02"},
    {"id": "AC-267", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.205317, "lng": -39.317866, "data": "2025-07-31"},
    {"id": "AC-268", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -7.205702, "lng": -39.317875, "data": "2025-10-20"},
    {"id": "AC-269", "cidade": "Juazeiro do Norte", "avenida": "Rua São Pedro", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -7.206604, "lng": -39.317892, "data": "2024-06-03"},
    {"id": "AC-270", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.689684, "lng": -40.349021, "data": "2025-08-28"},
    {"id": "AC-271", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.689669, "lng": -40.34897, "data": "2024-02-08"},
    {"id": "AC-272", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.689679, "lng": -40.348722, "data": "2025-09-21"},
    {"id": "AC-273", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.689687, "lng": -40.349746, "data": "2025-04-05"},
    {"id": "AC-274", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.689665, "lng": -40.349893, "data": "2025-05-02"},
    {"id": "AC-275", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.689664, "lng": -40.350189, "data": "2024-03-27"},
    {"id": "AC-276", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.689664, "lng": -40.349587, "data": "2025-03-25"},
    {"id": "AC-277", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.689676, "lng": -40.349924, "data": "2025-01-31"},
    {"id": "AC-278", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.689669, "lng": -40.349101, "data": "2024-03-08"},
    {"id": "AC-279", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.689678, "lng": -40.348937, "data": "2025-11-03"},
    {"id": "AC-280", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.689681, "lng": -40.34991, "data": "2025-08-19"},
    {"id": "AC-281", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.689667, "lng": -40.350157, "data": "2024-05-12"},
    {"id": "AC-282", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.689679, "lng": -40.350171, "data": "2025-10-20"},
    {"id": "AC-283", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.689668, "lng": -40.350069, "data": "2024-04-05"},
    {"id": "AC-284", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.689675, "lng": -40.349771, "data": "2024-11-12"},
    {"id": "AC-285", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.689686, "lng": -40.349197, "data": "2024-07-15"},
    {"id": "AC-286", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.689684, "lng": -40.349256, "data": "2025-06-03"},
    {"id": "AC-287", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.689664, "lng": -40.350093, "data": "2025-11-08"},
    {"id": "AC-288", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.689673, "lng": -40.348774, "data": "2024-06-06"},
    {"id": "AC-289", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.689669, "lng": -40.348724, "data": "2025-03-24"},
    {"id": "AC-290", "cidade": "Sobral", "avenida": "Av. Dom José", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.689661, "lng": -40.349084, "data": "2025-09-17"},
    {"id": "AC-291", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.71404, "lng": -40.335612, "data": "2024-11-12"},
    {"id": "AC-292", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.714036, "lng": -40.335618, "data": "2025-01-11"},
    {"id": "AC-293", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.714026, "lng": -40.335451, "data": "2025-01-26"},
    {"id": "AC-294", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.714039, "lng": -40.335343, "data": "2025-09-11"},
    {"id": "AC-295", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.714034, "lng": -40.334737, "data": "2025-07-21"},
    {"id": "AC-296", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.71403, "lng": -40.335564, "data": "2024-10-18"},
    {"id": "AC-297", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.714019, "lng": -40.334811, "data": "2024-05-30"},
    {"id": "AC-298", "cidade": "Sobral", "avenida": "Av. Fernandes Távora", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.714021, "lng": -40.335088, "data": "2024-12-23"},
    {"id": "AC-299", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.657957, "lng": -40.377198, "data": "2025-01-30"},
    {"id": "AC-300", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.657707, "lng": -40.377198, "data": "2025-10-27"},
    {"id": "AC-301", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.65819, "lng": -40.377208, "data": "2025-12-13"},
    {"id": "AC-302", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.657407, "lng": -40.3772, "data": "2024-01-06"},
    {"id": "AC-303", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.657979, "lng": -40.377207, "data": "2025-07-15"},
    {"id": "AC-304", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.657521, "lng": -40.377218, "data": "2024-08-31"},
    {"id": "AC-305", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.658122, "lng": -40.377219, "data": "2025-04-13"},
    {"id": "AC-306", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.657356, "lng": -40.377214, "data": "2024-01-17"},
    {"id": "AC-307", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.658525, "lng": -40.377198, "data": "2025-03-15"},
    {"id": "AC-308", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.657727, "lng": -40.377201, "data": "2025-11-11"},
    {"id": "AC-309", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.658484, "lng": -40.377199, "data": "2025-07-11"},
    {"id": "AC-310", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.658838, "lng": -40.377198, "data": "2025-04-26"},
    {"id": "AC-311", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.657695, "lng": -40.377217, "data": "2024-12-31"},
    {"id": "AC-312", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.65773, "lng": -40.377216, "data": "2025-08-18"},
    {"id": "AC-313", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.658338, "lng": -40.37722, "data": "2024-12-12"},
    {"id": "AC-314", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.657863, "lng": -40.377201, "data": "2025-12-13"},
    {"id": "AC-315", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.658218, "lng": -40.377198, "data": "2024-02-07"},
    {"id": "AC-316", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.658119, "lng": -40.377211, "data": "2024-11-19"},
    {"id": "AC-317", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.657599, "lng": -40.377206, "data": "2025-04-29"},
    {"id": "AC-318", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.658656, "lng": -40.377218, "data": "2024-02-18"},
    {"id": "AC-319", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.65774, "lng": -40.377197, "data": "2025-03-23"},
    {"id": "AC-320", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.657427, "lng": -40.377199, "data": "2024-12-13"},
    {"id": "AC-321", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.657612, "lng": -40.377196, "data": "2024-09-30"},
    {"id": "AC-322", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.657438, "lng": -40.3772, "data": "2024-07-03"},
    {"id": "AC-323", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.658328, "lng": -40.377198, "data": "2024-11-09"},
    {"id": "AC-324", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.658632, "lng": -40.377222, "data": "2024-12-25"},
    {"id": "AC-325", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.658641, "lng": -40.377202, "data": "2025-03-21"},
    {"id": "AC-326", "cidade": "Sobral", "avenida": "Av. John Sanford", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.658835, "lng": -40.377213, "data": "2025-11-18"},
    {"id": "AC-327", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.682012, "lng": -40.341067, "data": "2024-02-01"},
    {"id": "AC-328", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.682008, "lng": -40.340987, "data": "2024-05-09"},
    {"id": "AC-329", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.68201, "lng": -40.340863, "data": "2025-08-03"},
    {"id": "AC-330", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.682008, "lng": -40.341337, "data": "2025-01-15"},
    {"id": "AC-331", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.681994, "lng": -40.341392, "data": "2025-02-11"},
    {"id": "AC-332", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.682008, "lng": -40.34124, "data": "2024-07-09"},
    {"id": "AC-333", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.681989, "lng": -40.341159, "data": "2024-09-23"},
    {"id": "AC-334", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.68201, "lng": -40.341709, "data": "2024-07-23"},
    {"id": "AC-335", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.68201, "lng": -40.340799, "data": "2024-03-30"},
    {"id": "AC-336", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.681992, "lng": -40.342286, "data": "2024-03-07"},
    {"id": "AC-337", "cidade": "Sobral", "avenida": "Av. Cleto Pontes", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.682009, "lng": -40.341763, "data": "2025-12-18"},
    {"id": "AC-338", "cidade": "Sobral", "avenida": "Av. Dr. Guarany", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.680895, "lng": -40.339573, "data": "2024-05-22"},
    {"id": "AC-339", "cidade": "Sobral", "avenida": "Av. Dr. Guarany", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.6808, "lng": -40.339577, "data": "2025-01-12"},
    {"id": "AC-340", "cidade": "Caucaia", "avenida": "Rodovia CE-085", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.70518, "lng": -38.933711, "data": "2024-03-08"},
    {"id": "AC-341", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.731493, "lng": -38.651405, "data": "2025-02-23"},
    {"id": "AC-342", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.731487, "lng": -38.652102, "data": "2025-04-05"},
    {"id": "AC-343", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.731492, "lng": -38.65156, "data": "2025-10-17"},
    {"id": "AC-344", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.731495, "lng": -38.652634, "data": "2024-02-26"},
    {"id": "AC-345", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.73151, "lng": -38.652439, "data": "2024-11-26"},
    {"id": "AC-346", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.731513, "lng": -38.652219, "data": "2024-10-17"},
    {"id": "AC-347", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.731494, "lng": -38.65223, "data": "2024-10-08"},
    {"id": "AC-348", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.731504, "lng": -38.651717, "data": "2025-10-18"},
    {"id": "AC-349", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.731497, "lng": -38.651234, "data": "2025-09-11"},
    {"id": "AC-350", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.731513, "lng": -38.65125, "data": "2024-03-24"},
    {"id": "AC-351", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.731501, "lng": -38.651467, "data": "2025-08-08"},
    {"id": "AC-352", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.731512, "lng": -38.651466, "data": "2024-10-23"},
    {"id": "AC-353", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.73149, "lng": -38.65227, "data": "2024-10-31"},
    {"id": "AC-354", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.731513, "lng": -38.651426, "data": "2025-05-10"},
    {"id": "AC-355", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.731491, "lng": -38.651691, "data": "2024-12-19"},
    {"id": "AC-356", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.731513, "lng": -38.652141, "data": "2024-04-18"},
    {"id": "AC-357", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.731494, "lng": -38.651602, "data": "2024-05-24"},
    {"id": "AC-358", "cidade": "Caucaia", "avenida": "Av. Dom Lino Deodato", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.731489, "lng": -38.651734, "data": "2025-03-04"},
    {"id": "AC-359", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.741261, "lng": -38.602698, "data": "2024-11-16"},
    {"id": "AC-360", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.741269, "lng": -38.601786, "data": "2025-05-25"},
    {"id": "AC-361", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.741258, "lng": -38.602382, "data": "2025-06-01"},
    {"id": "AC-362", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.741266, "lng": -38.601728, "data": "2024-02-21"},
    {"id": "AC-363", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.741263, "lng": -38.601457, "data": "2024-10-19"},
    {"id": "AC-364", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.74126, "lng": -38.602647, "data": "2025-01-09"},
    {"id": "AC-365", "cidade": "Caucaia", "avenida": "Rodovia BR-222", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.741265, "lng": -38.602278, "data": "2025-07-29"},
    {"id": "AC-366", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.725762, "lng": -38.657007, "data": "2025-07-17"},
    {"id": "AC-367", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.726302, "lng": -38.656994, "data": "2024-05-11"},
    {"id": "AC-368", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.725157, "lng": -38.657013, "data": "2025-07-25"},
    {"id": "AC-369", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.724876, "lng": -38.656989, "data": "2025-02-15"},
    {"id": "AC-370", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.72558, "lng": -38.656999, "data": "2025-04-30"},
    {"id": "AC-371", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.725661, "lng": -38.656994, "data": "2024-12-01"},
    {"id": "AC-372", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.725214, "lng": -38.656993, "data": "2024-11-02"},
    {"id": "AC-373", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.725932, "lng": -38.656995, "data": "2025-07-30"},
    {"id": "AC-374", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.726172, "lng": -38.657004, "data": "2025-03-02"},
    {"id": "AC-375", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.726158, "lng": -38.657012, "data": "2025-09-03"},
    {"id": "AC-376", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.726279, "lng": -38.656996, "data": "2025-08-14"},
    {"id": "AC-377", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.72542, "lng": -38.657005, "data": "2025-10-06"},
    {"id": "AC-378", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.726138, "lng": -38.657005, "data": "2024-02-02"},
    {"id": "AC-379", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.726081, "lng": -38.656991, "data": "2024-11-17"},
    {"id": "AC-380", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.725858, "lng": -38.656994, "data": "2025-09-18"},
    {"id": "AC-381", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.724784, "lng": -38.657005, "data": "2024-05-21"},
    {"id": "AC-382", "cidade": "Caucaia", "avenida": "Av. Edson da Mota Carneiro", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.725974, "lng": -38.657005, "data": "2025-06-22"},
    {"id": "AC-383", "cidade": "Caucaia", "avenida": "Av. Central", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.742265, "lng": -38.602509, "data": "2025-07-13"},
    {"id": "AC-384", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.840738, "lng": -38.583885, "data": "2025-09-16"},
    {"id": "AC-385", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.851551, "lng": -38.644301, "data": "2024-10-31"},
    {"id": "AC-386", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.851547, "lng": -38.645121, "data": "2024-11-20"},
    {"id": "AC-387", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.851555, "lng": -38.64406, "data": "2024-10-21"},
    {"id": "AC-388", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.851569, "lng": -38.643969, "data": "2024-12-19"},
    {"id": "AC-389", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.851562, "lng": -38.645195, "data": "2024-03-21"},
    {"id": "AC-390", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.851568, "lng": -38.644147, "data": "2024-08-07"},
    {"id": "AC-391", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.85156, "lng": -38.644073, "data": "2024-05-20"},
    {"id": "AC-392", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.851551, "lng": -38.643924, "data": "2025-11-16"},
    {"id": "AC-393", "cidade": "Maracanaú", "avenida": "Av. Padre José Holanda", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.851558, "lng": -38.644752, "data": "2025-02-27"},
    {"id": "AC-394", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.877595, "lng": -38.622372, "data": "2025-07-17"},
    {"id": "AC-395", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.877313, "lng": -38.622365, "data": "2025-05-03"},
    {"id": "AC-396", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.878097, "lng": -38.622361, "data": "2025-10-23"},
    {"id": "AC-397", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.876841, "lng": -38.622357, "data": "2025-07-01"},
    {"id": "AC-398", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.878164, "lng": -38.622355, "data": "2025-03-03"},
    {"id": "AC-399", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.877297, "lng": -38.62236, "data": "2025-05-22"},
    {"id": "AC-400", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.876857, "lng": -38.62236, "data": "2024-02-08"},
    {"id": "AC-401", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.876993, "lng": -38.622367, "data": "2024-10-18"},
    {"id": "AC-402", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.878005, "lng": -38.62236, "data": "2025-05-31"},
    {"id": "AC-403", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.877668, "lng": -38.622348, "data": "2025-04-14"},
    {"id": "AC-404", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.878067, "lng": -38.622351, "data": "2024-10-29"},
    {"id": "AC-405", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.8781, "lng": -38.622368, "data": "2025-03-13"},
    {"id": "AC-406", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.877584, "lng": -38.62237, "data": "2024-05-23"},
    {"id": "AC-407", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.878232, "lng": -38.622358, "data": "2024-08-29"},
    {"id": "AC-408", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.877727, "lng": -38.622355, "data": "2025-08-09"},
    {"id": "AC-409", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.876932, "lng": -38.622363, "data": "2025-11-14"},
    {"id": "AC-410", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.877191, "lng": -38.62235, "data": "2025-12-21"},
    {"id": "AC-411", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.876901, "lng": -38.622352, "data": "2025-01-11"},
    {"id": "AC-412", "cidade": "Maracanaú", "avenida": "Av. IV", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.877686, "lng": -38.622354, "data": "2025-04-10"},
    {"id": "AC-413", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.86945, "lng": -38.616179, "data": "2025-07-04"},
    {"id": "AC-414", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.869449, "lng": -38.616525, "data": "2024-03-24"},
    {"id": "AC-415", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.869445, "lng": -38.616294, "data": "2024-04-24"},
    {"id": "AC-416", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.869451, "lng": -38.615381, "data": "2025-07-03"},
    {"id": "AC-417", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.869457, "lng": -38.615554, "data": "2025-11-27"},
    {"id": "AC-418", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.869467, "lng": -38.615358, "data": "2025-04-01"},
    {"id": "AC-419", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.869446, "lng": -38.616244, "data": "2025-07-31"},
    {"id": "AC-420", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.869455, "lng": -38.615452, "data": "2025-02-09"},
    {"id": "AC-421", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.869461, "lng": -38.615798, "data": "2024-02-16"},
    {"id": "AC-422", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.869449, "lng": -38.615261, "data": "2024-03-11"},
    {"id": "AC-423", "cidade": "Maracanaú", "avenida": "Av. Wilson Camurça", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.869463, "lng": -38.616251, "data": "2024-05-18"},
    {"id": "AC-424", "cidade": "Maracanaú", "avenida": "Av. Dr. Almir Pinto", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.890562, "lng": -38.650693, "data": "2025-04-04"},
    {"id": "AC-425", "cidade": "Maracanaú", "avenida": "Av. Dr. Almir Pinto", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.890393, "lng": -38.650584, "data": "2024-05-16"},
    {"id": "AC-426", "cidade": "Rodovias", "avenida": "Rodovia CE-040", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.955338, "lng": -38.384075, "data": "2025-06-25"},
    {"id": "AC-427", "cidade": "Rodovias", "avenida": "Rodovia CE-040", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.954814, "lng": -38.384472, "data": "2024-11-01"},
    {"id": "AC-428", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -4.09246, "lng": -38.507993, "data": "2024-09-10"},
    {"id": "AC-429", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -4.092165, "lng": -38.507993, "data": "2024-02-02"},
    {"id": "AC-430", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -4.091637, "lng": -38.508011, "data": "2024-09-03"},
    {"id": "AC-431", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -4.091877, "lng": -38.508002, "data": "2025-11-19"},
    {"id": "AC-432", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -4.092082, "lng": -38.508009, "data": "2025-03-25"},
    {"id": "AC-433", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -4.09179, "lng": -38.507988, "data": "2024-05-23"},
    {"id": "AC-434", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -4.09227, "lng": -38.508, "data": "2024-11-22"},
    {"id": "AC-435", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -4.092635, "lng": -38.508012, "data": "2024-11-05"},
    {"id": "AC-436", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -4.091202, "lng": -38.508007, "data": "2024-11-03"},
    {"id": "AC-437", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -4.092474, "lng": -38.507991, "data": "2025-10-03"},
    {"id": "AC-438", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -4.092464, "lng": -38.508001, "data": "2025-10-20"},
    {"id": "AC-439", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -4.092648, "lng": -38.507992, "data": "2025-02-22"},
    {"id": "AC-440", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -4.091665, "lng": -38.507995, "data": "2024-09-03"},
    {"id": "AC-441", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -4.091729, "lng": -38.507987, "data": "2024-02-29"},
    {"id": "AC-442", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -4.092789, "lng": -38.507997, "data": "2025-02-01"},
    {"id": "AC-443", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -4.091801, "lng": -38.507988, "data": "2025-01-14"},
    {"id": "AC-444", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -4.091401, "lng": -38.507989, "data": "2025-01-21"},
    {"id": "AC-445", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -4.092504, "lng": -38.507997, "data": "2025-08-24"},
    {"id": "AC-446", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -4.092476, "lng": -38.507994, "data": "2024-11-06"},
    {"id": "AC-447", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -4.091946, "lng": -38.508, "data": "2025-05-05"},
    {"id": "AC-448", "cidade": "Rodovias", "avenida": "Rodovia BR-116", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -4.091417, "lng": -38.507991, "data": "2024-09-02"},
    {"id": "AC-449", "cidade": "Rodovias", "avenida": "Rodovia CE-040", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.876164, "lng": -38.440845, "data": "2024-11-11"},
    {"id": "AC-450", "cidade": "Rodovias", "avenida": "Rodovia CE-040", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.876301, "lng": -38.440735, "data": "2025-04-25"},
    {"id": "AC-451", "cidade": "Rodovias", "avenida": "Rodovia CE-085", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.619007, "lng": -38.891328, "data": "2024-08-14"},
    {"id": "AC-452", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.730999, "lng": -38.783758, "data": "2025-03-03"},
    {"id": "AC-453", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.730993, "lng": -38.783804, "data": "2024-09-08"},
    {"id": "AC-454", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.730993, "lng": -38.783449, "data": "2025-05-15"},
    {"id": "AC-455", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.731004, "lng": -38.784533, "data": "2024-12-26"},
    {"id": "AC-456", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.731007, "lng": -38.783404, "data": "2025-10-19"},
    {"id": "AC-457", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.731001, "lng": -38.784447, "data": "2025-11-15"},
    {"id": "AC-458", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.731003, "lng": -38.783949, "data": "2024-03-10"},
    {"id": "AC-459", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.730994, "lng": -38.784051, "data": "2024-03-02"},
    {"id": "AC-460", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.730989, "lng": -38.784553, "data": "2025-11-06"},
    {"id": "AC-461", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.730994, "lng": -38.78395, "data": "2024-01-18"},
    {"id": "AC-462", "cidade": "Rodovias", "avenida": "Rodovia BR-222", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.730994, "lng": -38.784255, "data": "2025-05-29"},
    {"id": "AC-463", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.992369, "lng": -38.618005, "data": "2024-04-19"},
    {"id": "AC-464", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.991552, "lng": -38.617999, "data": "2025-06-23"},
    {"id": "AC-465", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.991681, "lng": -38.61801, "data": "2025-01-17"},
    {"id": "AC-466", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.991607, "lng": -38.618007, "data": "2024-11-03"},
    {"id": "AC-467", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.992688, "lng": -38.617995, "data": "2024-04-05"},
    {"id": "AC-468", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.992338, "lng": -38.617994, "data": "2025-12-20"},
    {"id": "AC-469", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.991572, "lng": -38.618012, "data": "2025-08-02"},
    {"id": "AC-470", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.991212, "lng": -38.618002, "data": "2024-08-23"},
    {"id": "AC-471", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.991291, "lng": -38.617999, "data": "2024-10-04"},
    {"id": "AC-472", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.991896, "lng": -38.618002, "data": "2025-07-31"},
    {"id": "AC-473", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.99218, "lng": -38.618008, "data": "2024-07-31"},
    {"id": "AC-474", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.992619, "lng": -38.618002, "data": "2024-03-19"},
    {"id": "AC-475", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.992473, "lng": -38.617989, "data": "2025-11-24"},
    {"id": "AC-476", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.9917, "lng": -38.617998, "data": "2025-12-06"},
    {"id": "AC-477", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.992425, "lng": -38.617995, "data": "2024-04-10"},
    {"id": "AC-478", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.992681, "lng": -38.61799, "data": "2025-09-01"},
    {"id": "AC-479", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.992635, "lng": -38.617993, "data": "2025-04-06"},
    {"id": "AC-480", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.992321, "lng": -38.618003, "data": "2024-07-09"},
    {"id": "AC-481", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.992553, "lng": -38.618013, "data": "2024-10-29"},
    {"id": "AC-482", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.991413, "lng": -38.618004, "data": "2025-01-24"},
    {"id": "AC-483", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.992525, "lng": -38.617993, "data": "2025-01-04"},
    {"id": "AC-484", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.991951, "lng": -38.61799, "data": "2024-10-03"},
    {"id": "AC-485", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.991887, "lng": -38.617988, "data": "2025-07-22"},
    {"id": "AC-486", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Queda de Moto", "severidade": "Fatal", "lat": -3.99212, "lng": -38.618002, "data": "2024-04-05"},
    {"id": "AC-487", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.992646, "lng": -38.617993, "data": "2024-10-25"},
    {"id": "AC-488", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.992641, "lng": -38.617999, "data": "2024-09-05"},
    {"id": "AC-489", "cidade": "Rodovias", "avenida": "Rodovia CE-060", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.992179, "lng": -38.617997, "data": "2024-10-02"},
    {"id": "AC-490", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.740025, "lng": -38.592276, "data": "2024-10-09"},
    {"id": "AC-491", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.740025, "lng": -38.592683, "data": "2024-09-09"},
    {"id": "AC-492", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.740031, "lng": -38.593622, "data": "2024-04-19"},
    {"id": "AC-493", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.74002, "lng": -38.593152, "data": "2025-01-24"},
    {"id": "AC-494", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.740028, "lng": -38.593665, "data": "2024-05-19"},
    {"id": "AC-495", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.740037, "lng": -38.592771, "data": "2024-11-17"},
    {"id": "AC-496", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.74003, "lng": -38.593101, "data": "2025-08-12"},
    {"id": "AC-497", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.740024, "lng": -38.593974, "data": "2025-01-08"},
    {"id": "AC-498", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.740032, "lng": -38.593281, "data": "2024-07-03"},
    {"id": "AC-499", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.740022, "lng": -38.594333, "data": "2024-08-02"},
    {"id": "AC-500", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.740036, "lng": -38.593719, "data": "2025-11-20"},
    {"id": "AC-501", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.74002, "lng": -38.593921, "data": "2025-03-09"},
    {"id": "AC-502", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.74003, "lng": -38.594109, "data": "2025-08-19"},
    {"id": "AC-503", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.740034, "lng": -38.593722, "data": "2025-07-10"},
    {"id": "AC-504", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.74002, "lng": -38.593871, "data": "2025-08-31"},
    {"id": "AC-505", "cidade": "Fortaleza", "avenida": "Av. Mister Hull (Km 3)", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -3.740036, "lng": -38.594267, "data": "2024-06-19"},
    {"id": "AC-506", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.760168, "lng": -38.484041, "data": "2024-12-05"},
    {"id": "AC-507", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.760136, "lng": -38.48432, "data": "2024-08-15"},
    {"id": "AC-508", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.760133, "lng": -38.484261, "data": "2024-08-14"},
    {"id": "AC-509", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.760145, "lng": -38.484244, "data": "2025-12-08"},
    {"id": "AC-510", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Atropelamento", "severidade": "Fatal", "lat": -3.760098, "lng": -38.484524, "data": "2024-10-29"},
    {"id": "AC-511", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.76017, "lng": -38.484064, "data": "2024-12-22"},
    {"id": "AC-512", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.760144, "lng": -38.484318, "data": "2024-12-22"},
    {"id": "AC-513", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.760065, "lng": -38.484776, "data": "2024-03-09"},
    {"id": "AC-514", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Colisão Traseira", "severidade": "Fatal", "lat": -3.760169, "lng": -38.48415, "data": "2025-10-25"},
    {"id": "AC-515", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.760095, "lng": -38.484657, "data": "2025-06-12"},
    {"id": "AC-516", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.760028, "lng": -38.485001, "data": "2024-08-25"},
    {"id": "AC-517", "cidade": "Fortaleza", "avenida": "Av. Washington Soares (Eng. Santana Jr.)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.759884, "lng": -38.485929, "data": "2025-02-09"},
    {"id": "AC-518", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.817626, "lng": -38.615487, "data": "2025-03-15"},
    {"id": "AC-519", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.819079, "lng": -38.615473, "data": "2025-08-14"},
    {"id": "AC-520", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.817908, "lng": -38.61546, "data": "2024-07-20"},
    {"id": "AC-521", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.819145, "lng": -38.615478, "data": "2025-10-16"},
    {"id": "AC-522", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.81916, "lng": -38.61547, "data": "2024-12-22"},
    {"id": "AC-523", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.819443, "lng": -38.615466, "data": "2025-09-21"},
    {"id": "AC-524", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.819887, "lng": -38.61547, "data": "2024-11-08"},
    {"id": "AC-525", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.81907, "lng": -38.615467, "data": "2025-03-04"},
    {"id": "AC-526", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.820035, "lng": -38.615462, "data": "2025-10-12"},
    {"id": "AC-527", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.820582, "lng": -38.615482, "data": "2025-07-22"},
    {"id": "AC-528", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.819541, "lng": -38.615487, "data": "2025-09-26"},
    {"id": "AC-529", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.819413, "lng": -38.615483, "data": "2024-07-18"},
    {"id": "AC-530", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.819469, "lng": -38.615484, "data": "2025-02-22"},
    {"id": "AC-531", "cidade": "Fortaleza", "avenida": "Av. Osório de Paiva (Siqueira II)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.820158, "lng": -38.615469, "data": "2024-06-20"},
    {"id": "AC-532", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -7.213757, "lng": -39.323769, "data": "2024-02-03"},
    {"id": "AC-533", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.216166, "lng": -39.323778, "data": "2025-08-02"},
    {"id": "AC-534", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.217359, "lng": -39.323765, "data": "2025-08-09"},
    {"id": "AC-535", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Colisão Traseira", "severidade": "Danos Materiais", "lat": -7.217797, "lng": -39.323763, "data": "2025-07-09"},
    {"id": "AC-536", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -7.219403, "lng": -39.323779, "data": "2024-08-11"},
    {"id": "AC-537", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -7.220199, "lng": -39.323767, "data": "2024-10-31"},
    {"id": "AC-538", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -7.221104, "lng": -39.323764, "data": "2025-03-25"},
    {"id": "AC-539", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -7.221788, "lng": -39.323781, "data": "2025-08-25"},
    {"id": "AC-540", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -7.223695, "lng": -39.324224, "data": "2024-06-18"},
    {"id": "AC-541", "cidade": "Juazeiro do Norte", "avenida": "Av. Padre Cícero (Km 4)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -7.223792, "lng": -39.323758, "data": "2025-08-06"},
    {"id": "AC-542", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.658981, "lng": -40.377219, "data": "2025-12-21"},
    {"id": "AC-543", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.661567, "lng": -40.377222, "data": "2025-11-26"},
    {"id": "AC-544", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.664246, "lng": -40.377214, "data": "2024-03-01"},
    {"id": "AC-545", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.666029, "lng": -40.377204, "data": "2024-09-12"},
    {"id": "AC-546", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.669151, "lng": -40.377196, "data": "2025-05-16"},
    {"id": "AC-547", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.671134, "lng": -40.377212, "data": "2025-04-07"},
    {"id": "AC-548", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.672797, "lng": -40.377203, "data": "2025-06-11"},
    {"id": "AC-549", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.675379, "lng": -40.37722, "data": "2025-05-14"},
    {"id": "AC-550", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.677046, "lng": -40.377204, "data": "2025-04-14"},
    {"id": "AC-551", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Queda de Moto", "severidade": "Danos Materiais", "lat": -3.679034, "lng": -40.377205, "data": "2025-02-11"},
    {"id": "AC-552", "cidade": "Sobral", "avenida": "Av. John Sanford (Junco Sul)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.679785, "lng": -40.37722, "data": "2024-11-26"},
    {"id": "AC-553", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.74127, "lng": -38.602903, "data": "2025-05-11"},
    {"id": "AC-554", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.741272, "lng": -38.607694, "data": "2024-04-11"},
    {"id": "AC-555", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.741266, "lng": -38.611884, "data": "2025-03-27"},
    {"id": "AC-556", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.741253, "lng": -38.61508, "data": "2025-10-27"},
    {"id": "AC-557", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.741276, "lng": -38.618288, "data": "2025-11-01"},
    {"id": "AC-558", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.741271, "lng": -38.622612, "data": "2024-02-23"},
    {"id": "AC-559", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.741259, "lng": -38.625745, "data": "2025-03-15"},
    {"id": "AC-560", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Capotamento", "severidade": "Fatal", "lat": -3.741261, "lng": -38.629607, "data": "2024-03-20"},
    {"id": "AC-561", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.741259, "lng": -38.631529, "data": "2024-01-09"},
    {"id": "AC-562", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Capotamento", "severidade": "Danos Materiais", "lat": -3.741263, "lng": -38.635138, "data": "2025-12-11"},
    {"id": "AC-563", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.741259, "lng": -38.636569, "data": "2024-04-15"},
    {"id": "AC-564", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Colisão Lateral", "severidade": "Fatal", "lat": -3.741272, "lng": -38.637959, "data": "2025-10-18"},
    {"id": "AC-565", "cidade": "Caucaia", "avenida": "Rodovia BR-222 (Acesso)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.741272, "lng": -38.640862, "data": "2025-09-16"},
    {"id": "AC-566", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.840977, "lng": -38.583893, "data": "2025-02-25"},
    {"id": "AC-567", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.84261, "lng": -38.58387, "data": "2024-05-23"},
    {"id": "AC-568", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.844314, "lng": -38.583878, "data": "2024-11-18"},
    {"id": "AC-569", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.846097, "lng": -38.583873, "data": "2025-07-20"},
    {"id": "AC-570", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.848464, "lng": -38.583877, "data": "2025-11-05"},
    {"id": "AC-571", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -3.849108, "lng": -38.583884, "data": "2025-02-05"},
    {"id": "AC-572", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Colisão Lateral", "severidade": "Danos Materiais", "lat": -3.850619, "lng": -38.583876, "data": "2025-05-21"},
    {"id": "AC-573", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.851966, "lng": -38.58387, "data": "2025-06-24"},
    {"id": "AC-574", "cidade": "Maracanaú", "avenida": "Av. Mendel Steinbruch (Ceasa Norte)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -3.852734, "lng": -38.583888, "data": "2024-05-15"},
    {"id": "AC-575", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.980611, "lng": -38.514274, "data": "2025-11-30"},
    {"id": "AC-576", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -3.984343, "lng": -38.514281, "data": "2024-01-18"},
    {"id": "AC-577", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -3.989003, "lng": -38.514282, "data": "2025-02-11"},
    {"id": "AC-578", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Capotamento", "severidade": "Com Vítima", "lat": -3.993713, "lng": -38.514284, "data": "2025-03-09"},
    {"id": "AC-579", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -3.996862, "lng": -38.514276, "data": "2024-06-05"},
    {"id": "AC-580", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Colisão Lateral", "severidade": "Com Vítima", "lat": -4.000427, "lng": -38.514288, "data": "2024-06-08"},
    {"id": "AC-581", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -4.004116, "lng": -38.514273, "data": "2024-11-13"},
    {"id": "AC-582", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -4.007014, "lng": -38.514273, "data": "2024-09-07"},
    {"id": "AC-583", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Queda de Moto", "severidade": "Com Vítima", "lat": -4.009226, "lng": -38.514293, "data": "2024-02-26"},
    {"id": "AC-584", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -4.012637, "lng": -38.514272, "data": "2024-01-13"},
    {"id": "AC-585", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -4.015048, "lng": -38.514289, "data": "2025-06-19"},
    {"id": "AC-586", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -4.018081, "lng": -38.514283, "data": "2024-05-09"},
    {"id": "AC-587", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Atropelamento", "severidade": "Danos Materiais", "lat": -4.019378, "lng": -38.514279, "data": "2024-01-31"},
    {"id": "AC-588", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Colisão Traseira", "severidade": "Com Vítima", "lat": -4.02167, "lng": -38.514285, "data": "2025-08-13"},
    {"id": "AC-589", "cidade": "Rodovias", "avenida": "Rodovia BR-116 (Itaitinga)", "tipo": "Atropelamento", "severidade": "Com Vítima", "lat": -4.023715, "lng": -38.514295, "data": "2025-05-26"}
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
