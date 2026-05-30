import csv
import json
import os

def normalize_severidade(sev):
    if not sev:
        return "Danos Materiais"
    s = str(sev).lower().strip()
    if "fatal" in s or "obito" in s or "óbito" in s:
        return "Fatal"
    if "vit" in s or "vít" in s or "vt" in s or ("v" in s and "tima" in s) or "machucad" in s:
        return "Com Vítima"
    return "Danos Materiais"

def load_csv_as_list(filepath, float_cols, int_cols):
    data = []
    if not os.path.exists(filepath):
        print(f"Erro: Arquivo {filepath} não encontrado.")
        return None
    with open(filepath, mode='r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            if not row.get('id'):
                continue
            # format column types
            formatted_row = {}
            for k, v in row.items():
                if k in float_cols:
                    try:
                        formatted_row[k] = float(v)
                    except ValueError:
                        formatted_row[k] = 0.0
                elif k in int_cols:
                    try:
                        formatted_row[k] = int(v)
                    except ValueError:
                        formatted_row[k] = 0
                else:
                    formatted_row[k] = v
            data.append(formatted_row)
    return data

def main():
    print("=" * 60)
    print("RadarCE: Sincronizando CSVs com o Banco de Dados do Dashboard...")
    print("=" * 60)
    
    # 1. Carregar radares
    radares_cols_float = ['latitude', 'longitude']
    radares_cols_int = ['velocidade_limite', 'multas_anuais', 'faturamento_estimado_anual_rs']
    radares_data = load_csv_as_list('data/organizados/radares_ceara.csv', radares_cols_float, radares_cols_int)
    
    if radares_data is None:
        return
        
    # Mapear chaves para o padrão do JS
    radares_js = []
    for r in radares_data:
        radares_js.append({
            "id": r["id"],
            "cidade": r["cidade"],
            "avenida": r["avenida"],
            "localizacao": r["localizacao"],
            "lat": r["latitude"],
            "lng": r["longitude"],
            "velocidade_limite": r["velocidade_limite"],
            "multas_anuais": r["multas_anuais"],
            "faturamento_estimado": r["faturamento_estimado_anual_rs"],
            "classificacao": r["classificacao"],
            "descricao": r["descricao"]
        })
        
    # 2. Carregar acidentes
    acidentes_cols_float = ['latitude', 'longitude']
    acidentes_data = load_csv_as_list('data/organizados/acidentes_ceara.csv', acidentes_cols_float, [])
    
    if acidentes_data is None:
        return
        
    # Mapear chaves para o padrão do JS
    acidentes_js = []
    for a in acidentes_data:
        acidentes_js.append({
            "id": a["id"],
            "numero_boletim": a["numero_boletim"],
            "cidade": a["cidade"],
            "avenida": a["avenida"],
            "tipo": a["tipo"],
            "severidade": normalize_severidade(a["severidade"]),
            "lat": a["latitude"],
            "lng": a["longitude"],
            "data": a["data"],
            "hora": a["hora"],
            "endereco": a["endereco"],
            "tipo_via": a["tipo_via"],
            "ponto_referencia": a["ponto_referencia"],
            "condicao_climatica": a["condicao_climatica"],
            "estado_pista": a["estado_pista"],
            "sinalizacao": a["sinalizacao"],
            "iluminacao": a["iluminacao"],
            "envolvidos_perfil": a["envolvidos_perfil"],
            "tipo_veiculo": a["tipo_veiculo"],
            "estado_vitima": a["estado_vitima"],
            "perfil_condutor_principal": a["perfil_condutor_principal"],
            "fluxo_transito": a["fluxo_transito"]
        })
        
    print(f"-> {len(radares_js)} Radares lidos do CSV.")
    print(f"-> {len(acidentes_js)} Acidentes lidos do CSV.")
    
    # 3. Ler app.js atual
    app_js_path = 'js/app.js'
    if not os.path.exists(app_js_path):
        print(f"Erro: Arquivo {app_js_path} não encontrado.")
        return
        
    with open(app_js_path, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Localizar a seção de inicialização
    split_marker = '// ==========================================================================\n// APPLICATION INITIALIZATION & CONFIGURATION'
    if split_marker not in content:
        split_marker = '// ==========================================================================\r\n// APPLICATION INITIALIZATION & CONFIGURATION'
        
    if split_marker not in content:
        print("Erro: Marcadores de inicialização do app.js não encontrados!")
        return
        
    parts = content.split(split_marker)
    
    # Montar novo cabeçalho com os dados atualizados em formato compacto (uma linha por objeto)
    radares_json_lines = ",\n    ".join([json.dumps(r, ensure_ascii=False) for r in radares_js])
    radares_json = f"[\n    {radares_json_lines}\n]"
    
    acidentes_json_lines = ",\n    ".join([json.dumps(a, ensure_ascii=False) for a in acidentes_js])
    acidentes_json = f"[\n    {acidentes_json_lines}\n]"
    
    new_header = f"""// ==========================================================================
// DATASETS: RADARES & ACIDENTES (DADOS DO CEARÁ)
// ==========================================================================

let RADARES = {radares_json};

let ACIDENTES = {acidentes_json};

"""
    # Juntar e gravar de volta no app.js
    new_content = new_header + split_marker + parts[1]
    
    with open(app_js_path, 'w', encoding='utf-8') as f:
        f.write(new_content)
        
    print("-> SUCESSO: O arquivo 'app.js' foi atualizado com os novos dados do CSV!")
    print("=" * 60)

if __name__ == '__main__':
    main()
