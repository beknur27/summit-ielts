(()=>{
const modules=[
['Listening','≈ 30 минут · 4 части · 40 вопросов','Перед записью прочитай вопросы. Запись на экзамене звучит один раз. Если потерял ответ, переходи к следующему вопросу, чтобы не пропустить ещё несколько.','За 15 минут прослушай один фрагмент без пауз, проверь ответы и повтори с текстом только те фразы, в которых ошибся.',[
['Исправления и числа','Прочитай подпись к пропуску. Departure означает отправление, arrival — прибытие. Услышав число, запиши его на черновике и дослушай фразу.','Слова actually, sorry и instead могут менять ответ. Различай fifteen и fifty по ударению и окончанию.','Coach departure time: ___','What time does the coach leave?',['09:15','09:40','09:50'],2,'09:15 было в старом расписании. 09:40 — время, когда нужно быть на остановке. Автобус отправляется в 09:50.','The coach was due to leave at nine fifteen. Sorry, that’s the old timetable. It now leaves at nine fifty. Please be at the stop ten minutes before departure.'],
['Лимит слов и окончания','До прослушивания определи часть речи. После your own ожидается существительное. Прочитай ограничение на число слов.','Для ONE WORD ONLY перепиши одно слово из записи. Проверь, требуется ли множественное число. Лишнее слово может стоить балла.','Bring your own ___ .  •  ONE WORD ONLY','Как заполнить пропуск?',['headphones','own headphones','map'],0,'В записи слышно headphones. Слово own уже напечатано, а карту выдадут на месте. Сохрани окончание -s.','You’ll need a notebook and a pencil. At the entrance we’ll give you a map. Oh, and please remember to bring your own headphones.'],
['Мнение говорящего','Сравни варианты до прослушивания. Подумай, как каждую идею можно выразить другими словами. Например, inconvenient transport можно передать через last bus.','Some people say вводит чужое мнение. После personally и what puts me off слушай позицию самого говорящего.','The speaker is considering an evening course.','What is the speaker’s main concern?',['The price','Transport home','The teaching style'],1,'Говорящий считает цену разумной. Его беспокоит, что последний автобус уходит до окончания занятия.','Some people say the course is too expensive. Personally, I find the price reasonable. What puts me off is that the last bus home leaves before the class ends.']]],
['Reading','60 минут · 3 текста · 40 вопросов','Начни с заголовков и первых предложений, затем ищи доказательство к каждому ответу. Для первой тренировки попробуй распределить время как 17, 20 и 23 минуты, включая проверку.','За 20 минут реши один блок вопросов. Для каждой ошибки выпиши предложение из текста и пару перефразировок из вопроса и ответа.',[
['True, False или Not Given','Раздели утверждение на факты. Отдельно проверь, кто совершил действие, когда и почему. True подтверждается текстом, False ему противоречит. Для Not Given информации недостаточно.','Попробуй доказать обратное. Если текст допускает оба варианта, выбирай Not Given. Собственный опыт здесь не помогает.','The gallery opened in 2018. Entry is free for students on Fridays.','Students also get free entry on Mondays.',['True','False','Not Given'],2,'Про понедельник сведений нет. Если бы было написано only on Fridays, утверждение противоречило бы тексту и ответом стало бы False.'],
['Подбор заголовка','Прочитай весь абзац. Сформулируй его основную мысль в пяти словах, затем сравни с заголовками.','Пример, дата или знакомое слово могут увести от главной мысли. После however часто следует важный поворот.','The park gained new benches and a fountain. Yet visitor numbers barely changed. Only when a footbridge connected the park to nearby homes did attendance double.','Which heading best fits the paragraph?',['The importance of easy access','A history of park furniture','Why families stopped visiting'],0,'Скамейки и фонтан служат фоном. Посещаемость выросла после того, как стало проще добраться до парка.'],
['Перефразирование и ограничения','Найди в вопросе число или редкое имя. В соответствующем месте текста прочитай ещё предложение до и после. Сравни направление изменения.','Reduced by 20% означает снижение на 20%, reduced to 20% — снижение до 20%. Следи также за словами all, some и only.','After the repairs, water use fell from 100 litres a day to 80 litres. Electricity consumption remained unchanged.','Which statement matches the text?',['Water use fell to 20% of its former level.','Water use dropped by one fifth.','Both figures fell.'],1,'Расход воды снизился на 20 из 100 литров, то есть на одну пятую. Осталось 80% прежнего объёма. Электропотребление не изменилось.']]],
['Writing','60 минут · 2 задания · IELTS Academic','Ориентир — 20 минут на Task 1 и 40 на Task 2. Минимум 150 и 250 слов соответственно. Task 2 имеет двойной вес. Оставь несколько минут на проверку в каждом задании.','Чередуй дни. Сегодня напиши обзор и один абзац с цифрами. Завтра за 40 минут напиши эссе. При проверке оцени выполнение задания, связность, лексику и грамматику.',[
['Task 1 · Как написать обзор','Сначала проверь единицы измерения и даты. Отметь общий тренд, лидера и исключение. После вводной фразы дай overview в одном-двух предложениях.','Детали сгруппируй по сходству и подкрепи цифрами. Не придумывай причины изменений. Для карты сравни ключевые изменения, для процесса укажи начало и конец.','Share of trips by bike, 2010 to 2025: Avon 8% → 24%, Brook 18% → 20%, Cliff 12% → 9%.','Какой обзор точнее?',['Overall, cycling increased in every town.','Overall, Avon saw the sharpest rise, while Cliff was the only town to record a decline.','Avon improved because the mayor built cycle lanes.'],1,'В Avon рост составил 16 процентных пунктов, в Brook — два. Cliff показал снижение. О действиях мэра данных нет.'],
['Task 2 · Как раскрыть вопрос','Подчеркни глаголы в инструкции. Для discuss both views and give your own opinion нужны две точки зрения и твоя позиция. Составь план до написания введения.','В каждом основном абзаце развивай одну мысль по схеме «тезис → механизм → пример». В заключении вернись к позиции без новых аргументов.','Some people prefer free public transport. Others say fares are necessary. Discuss both views and give your own opinion.','Какой план выполняет всю инструкцию?',['Доступность для семей, финансирование за счёт билетов, моя позиция о льготах','Три преимущества бесплатного транспорта','История автобусов и личный опыт'],0,'Один возможный тезис — While fares help fund reliable services, I favour free travel for low-income passengers. Дальше объясни обе стороны и обоснуй выбор.'],
['Проверка абзаца','Прочитай абзац два раза. Сначала проверь, отвечает ли он на вопрос и понятно ли, к чему относятся местоимения. Затем проверь подлежащее и глагол, артикли и окончания.','Точность важнее редких слов. Вместо неопределённого This is good покажи конкретное следствие.','Lower fares can improve access to education. ___','Какая фраза лучше развивает мысль?',['Education is very important nowadays.','Public transport have many advantages.','For example, a student who saves money on the daily bus journey may be able to attend an extra evening class.'],2,'Пример со студентом связывает экономию с возможностью учиться. Фраза об образовании слишком общая, а в предложении о транспорте нужно has.']]],
['Speaking','11–14 минут · 3 части','Оцениваются беглость и связность, словарный запас, грамматика и произношение. Запиши ответ на диктофон, отметь длинные паузы и непонятные слова, затем ответь ещё раз.','За 10 минут ответь на два личных вопроса, запиши один монолог и обсуди более общий вопрос. При повторе исправь одну конкретную проблему.',[
['Part 1 · Развёрнутый ответ','Вопросы о повседневной жизни занимают примерно 4–5 минут. Сразу дай ответ, добавь причину или небольшую деталь. Два-три предложения — удобная тренировка.','Услышав How often, назови частоту. Если забыл слово, опиши его проще. Не заучивай длинную речь.','How often do you read for pleasure?','Какой ответ точнее раскрывает вопрос?',['Yes, I do.','Most evenings. I usually read a few pages before bed because it helps me switch off.','Reading is an essential part of modern society.'],1,'Most evenings отвечает на вопрос о частоте, дальше идут пример и причина. Теперь скажи свой ответ о любимом занятии.'],
['Part 2 · Минута на подготовку','За минуту выпиши короткие опоры по карточке. Говори от одной до двух минут. Удобный порядок — место, событие, сложность и результат.','Добавь один конкретный эпизод. Если осталось время, объясни, что изменилось после события. Не трать минуту на полные предложения.','Describe a skill you learned. Say where you learned it, who helped you, what was difficult and why it matters.','Какие заметки помогут раскрыть все пункты?',['Cycling · park · cousin · balance · now ride to school','Useful · great · good · amazing','I would like to talk about a very important skill.'],0,'Первая цепочка даёт и детали истории, и её результат. Подготовь собственную цепочку и проверь по таймеру, хватает ли материала на 90 секунд.'],
['Part 3 · Обсуждение идей','Теперь перейди от личного опыта к обществу. Выскажи мнение, объясни причину, приведи пример и уточни, когда вывод может не работать.','Для сравнения используй whereas, для оговорки — although или it depends on. Выбирай связку по смыслу.','Should schools teach more practical skills?','Какой ответ показывает аргументацию?',['My school is near my house.','Yes, definitely. It is a very important question.','Yes, because budgeting helps teenagers manage money. For instance, they can plan a weekly food budget, although younger pupils may need simpler tasks.'],2,'Ответ о планировании бюджета содержит позицию, объяснение, пример и оговорку. Попробуй защитить обратную позицию за 40 секунд.']]]
]
// Vary the position of the correct choice between sections.
modules.forEach((mod,i)=>mod[4].forEach((lesson,j)=>{
 const target=[[2,0,1],[0,2,1],[1,2,0],[2,1,0]][i][j]
 const choices=lesson[5],previous=lesson[6]
 ;[choices[target],choices[previous]]=[choices[previous],choices[target]]
 lesson[6]=target
}))
const el=document.createElement('dialog')
el.id='guide'
el.setAttribute('aria-label','Уроки IELTS Academic')
document.body.append(el)
const profileOpen=()=>student&&!student.guest&&current?.id===student.id&&!!m.querySelector('button[onclick="practice(4)"]')
let section=0,unit=0
function draw(i,j){
 section=i;unit=j
 const [name,length,start,plan,lessons]=modules[i], [title,how,tip,example,question,answers,key,why,transcript]=lessons[j]
 el.innerHTML=`<div class="row guidebar"><b>Summit · Уроки</b><button data-close>Закрыть ✕</button></div>
 <div class=guidebody><div class=guidetabs>${modules.map(([label],k)=>`<button data-unit="${k}" aria-pressed="${i===k}">${label}</button>`).join('')}</div>
 <p><small>${length}</small></p><p>${start}</p>
 <div class=chapters>${lessons.map(([label],k)=>`<button aria-pressed="${j===k}" data-chapter="${k}">${k+1}. ${label}</button>`).join('')}</div>
 <article><small>УРОК ${j+1} ИЗ 3 · ${name}</small><h2>${title}</h2><p>${how}</p>
 <div class=hint><b>На что обратить внимание</b><br>${tip}</div>
 <h3>Попробуй сам</h3><p class=paper>${example}</p>
 ${transcript?`<audio controls preload="none" aria-label="Фрагмент для прослушивания" src="./audio/${j}.wav"></audio><details><summary>Текст записи</summary>${transcript}</details>`:''}
 <p><b>${question}</b></p>${answers.map((answer,k)=>`<button class=choice data-answer="${k}">${'ABC'[k]}. ${answer}</button>`).join('')}
 <div role=status id=explain></div></article>
 <p><b>Как тренироваться</b><br>${plan}</p>
 <div class=row><button class=dark data-next>${j<2?'Следующий урок':i===3?'Вернуться к Listening':'Далее · '+modules[i+1][0]}</button>${!frame?`<button class=orange data-train>Тренировка · ${name}</button>`:''}</div>
 <p><small>${frame?'Закрой уроки, чтобы продолжить текущее задание.':profileOpen()?'Практика откроется в твоём профиле.':'Без открытого профиля ученика практика сохраняется только на устройстве.'} Примеры созданы для тренировки.</small></p>
 <a target="_blank" rel="noopener noreferrer" href="https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-${name.toLowerCase()}">Формат ${name} на IELTS.org</a> · <a target="_blank" rel="noopener noreferrer" href="https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail">Критерии оценки</a></div>`
 el.scrollTop=0
 el.querySelectorAll('[data-answer]').forEach(btn=>btn.onclick=()=>{
 const chosen=Number(btn.dataset.answer)
 el.querySelectorAll('[data-answer]').forEach((b,k)=>b.className='choice '+(k===key?'right':k===chosen?'wrong':''))
 el.querySelector('#explain').innerHTML='<p><b>'+(chosen===key?'Верно!':'Правильный ответ — '+'ABC'[key]+'.')+'</b> '+why+'</p>'
 })
}
el.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const a=b.dataset
 if('close'in a)el.close()
 if('unit'in a)draw(+a.unit,0)
 if('chapter'in a)draw(section,+a.chapter)
 if('next'in a)draw(unit===2?(section+1)%4:section,(unit+1)%3)
 if('train'in a){el.close();if(!profileOpen())student={guest:true,state:JSON.parse(localStorage.getItem('summit-guest')||'{}')};practice(section)}
})
el.onclose=()=>el.querySelector('audio')?.pause()
window.guideOpen=(i=0)=>{draw(i,0);el.showModal()}
let selected=modules.findIndex(x=>x[0].toLowerCase()===new URLSearchParams(location.search).get('lesson'))
if(selected>=0)guideOpen(selected)
})()
