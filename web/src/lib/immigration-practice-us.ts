import type { ImmigrationPracticeQuestion } from './immigration-practice-data';

type Bilingual = readonly [english: string, korean: string];
type Option = readonly [choice: Bilingual, explanation: Bilingual];

function localized([en, ko]: Bilingual) {
  return { en, ko };
}

function question(
  id: string,
  sourceUrl: string,
  prompt: Bilingual,
  answerIndex: number,
  options: readonly [Option, Option, Option],
): ImmigrationPracticeQuestion {
  return {
    id,
    sourceUrl,
    prompt: localized(prompt),
    options: options.map(([choice]) => localized(choice)),
    answerIndex,
    explanations: options.map(([, explanation]) => localized(explanation)),
  };
}

const visaProcess = 'https://travel.state.gov/content/travel/en/us-visas/immigrate/the-immigrant-visa-process';
const nvc = visaProcess + '/step-1-submit-a-petition/step-2-begin-nvc-processing.html';
const fees = visaProcess + '/step-1-submit-a-petition/step-3-pay-fees.html';
const support = visaProcess + '/step-1-submit-a-petition/affidavit-of-support.html';
const financial = visaProcess + '/step-5-collect-financial-evidence-and-other-supporting-documents.html';
const ds260 = visaProcess + '/step-5-collect-financial-evidence-and-other-supporting-documents/step-6-complete-online-visa-application.html';
const civil = visaProcess + '/step-5-collect-financial-evidence-and-other-supporting-documents/step-7-collect-civil-documents.html';
const scan = visaProcess + '/step-8-scan-collected-documents.html';
const submit = visaProcess + '/step-8-scan-collected-documents/step-9-upload-and-submit-scanned-documents.html';
const refusal = 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/administrative-processing-information.html';
const afterInterview = visaProcess + '/step-10-prepare-for-the-interview/step-12-after-the-interview.html';

export const greenCardSources = [
  { label: 'U.S. Department of State · NVC processing', url: nvc },
  { label: 'U.S. Department of State · NVC fees', url: fees },
  { label: 'U.S. Department of State · Affidavit of Support', url: support },
  { label: 'U.S. Department of State · Financial evidence', url: financial },
  { label: 'U.S. Department of State · Form DS-260', url: ds260 },
  { label: 'U.S. Department of State · Civil documents', url: civil },
  { label: 'U.S. Department of State · Scanning documents', url: scan },
  { label: 'U.S. Department of State · Submitting documents', url: submit },
  { label: 'U.S. Department of State · Administrative processing', url: refusal },
  { label: 'U.S. Department of State · After the interview', url: afterInterview },
];

export const greenCardQuestions: ImmigrationPracticeQuestion[] = [
  question('us-nvc-welcome', nvc, [
    'A family abroad receives an NVC Welcome Letter after USCIS approves their petition. Which task can they use the letter to start?',
    '해외에 있는 한 가족이 USCIS의 청원 승인 후 국립비자센터(NVC) 안내문을 받았습니다. 이 안내문을 이용해 무엇을 시작할 수 있나요?',
  ], 1, [
    [['Book entry inspection with U.S. border officers', '미국 국경 담당자와 입국 심사 예약'], ['The Welcome Letter concerns visa case processing. It is not a border appointment.', '안내문은 비자 사건 처리에 관한 것이며 입국 심사 예약 안내가 아닙니다.']],
    [['Sign in to CEAC and check the visa case', 'CEAC에 로그인해 비자 사건 확인'], ['The letter provides the information needed to use the Consular Electronic Application Center and follow the case.', '안내문에 나온 정보로 영사 전자신청센터(CEAC)에 접속해 사건 진행 상황을 확인할 수 있습니다.']],
    [['Look up a sworn statement from the visa interview', '비자 면접에서 선서하고 한 진술 확인'], ['The letter comes during case preparation. It does not report anything from a later interview.', '안내문은 사건 준비 단계에서 발송됩니다. 이후 면접에서 한 진술을 담고 있지 않습니다.']],
  ]),
  question('us-priority-date', nvc, [
    'A family-preference applicant sees that their petition was approved. They want to check whether an immigrant visa number is available for their category and priority date. Which resource should they consult?',
    '가족 초청 우선순위 범주의 신청인이 청원 승인을 확인했습니다. 자신의 범주와 우선일자에 비자 번호가 배정될 수 있는지 어디서 확인하나요?',
  ], 2, [
    [['The civil-document country table', '국가별 신분관계 서류 표'], ['The country table identifies acceptable documents. It does not show immigrant visa number availability.', '이 표는 인정되는 서류를 안내하며 이민비자 번호 배정 가능 여부를 보여 주지 않습니다.']],
    [['The CEAC payment receipt', 'CEAC 납부 영수증'], ['A payment receipt records a fee. It does not show the cutoff for a preference category.', '납부 영수증은 수수료 납부 기록이며 우선순위 범주의 기준일을 보여 주지 않습니다.']],
    [['The State Department’s monthly Visa Bulletin', '미국 국무부 월간 비자 게시판(Visa Bulletin)'], ['The bulletin publishes visa availability information used with the applicant’s category and priority date. Petition approval alone does not establish availability.', '이 게시판에서는 신청인의 범주와 우선일자에 맞춰 비자 번호 배정 가능 여부를 확인할 수 있습니다. 청원 승인만으로 배정 가능 여부가 정해지지는 않습니다.']],
  ]),
  question('us-nvc-fees', fees, [
    'CEAC shows an Immigrant Visa Application Processing Fee and an Affidavit of Support Fee for a case. The family has already paid the USCIS petition filing fee. How should they understand these two entries?',
    '사건의 CEAC 화면에 이민비자 신청 처리 수수료와 재정 보증 심사 수수료가 표시됩니다. 가족은 이미 USCIS에 청원 접수 수수료를 냈습니다. 화면의 두 항목은 무엇인가요?',
  ], 0, [
    [['They are NVC fees for two distinct parts of processing.', '두 항목은 서로 다른 심사 업무에 대한 NVC 수수료다.'], ['NVC lists one fee for the visa application and another for Affidavit of Support processing. The earlier petition payment covers its own filing.', 'NVC는 비자 신청 처리 수수료와 재정 보증 심사 수수료를 각각 표시합니다. 앞서 낸 수수료는 청원 접수 비용입니다.']],
    [['They are two displays of the USCIS petition fee.', '두 항목은 USCIS 청원 접수 수수료를 중복 표시한 것이다.'], ['The displayed fees concern work done after the petition stage. They do not show a duplicate record of the petition payment.', '표시된 항목은 청원 이후 단계의 업무에 대한 수수료입니다. 청원 수수료를 중복해서 표시한 것이 아닙니다.']],
    [['One fee pays for the visa and the other pays for the physical Green Card.', '한 항목은 비자 비용이고 다른 항목은 실물 영주권 카드 비용이다.'], ['The second entry is for processing the financial sponsorship paperwork. It is separate from any USCIS charge for producing and issuing the card.', '두 번째 항목은 재정 보증 서류 심사 비용입니다. USCIS의 실물 카드 발급 관련 비용과는 별개입니다.']],
  ]),
  question('us-joint-sponsor', support, [
    'A family case requires an I-864. The petitioner does not meet the financial requirement on their own and a qualified joint sponsor agrees to help. How does the joint sponsor change what the petitioner files?',
    '한 가족 초청 사건에 I-864 재정 보증서가 필요합니다. 청원인이 혼자서는 재정 요건을 충족하지 못해 자격을 갖춘 공동 보증인이 돕기로 했습니다. 청원인이 제출할 서류는 어떻게 되나요?',
  ], 2, [
    [['The joint sponsor takes over and the petitioner skips the I-864.', '공동 보증인이 대신하므로 청원인은 I-864를 생략한다.'], ['The petitioner remains a sponsor in this case and still files an I-864.', '이 사례에서 청원인은 계속 보증인이므로 본인의 I-864도 제출합니다.']],
    [['The applicant signs the one I-864 for both sponsors.', '신청인이 두 보증인을 대신해 I-864 한 부에 서명한다.'], ['A person who takes on financial sponsorship signs their own affidavit. The applicant’s signature does not replace either sponsor’s.', '재정 보증을 맡는 사람이 자신의 보증서에 서명합니다. 비자 신청인의 서명이 어느 보증인의 서명도 대신하지 못합니다.']],
    [['The petitioner files their own I-864 and the joint sponsor adds a separate one.', '청원인이 자신의 I-864를 제출하고 공동 보증인도 별도로 제출한다.'], ['Joint sponsorship supplements the petitioner’s affidavit and does not remove the petitioner’s obligation to file it.', '공동 보증은 청원인의 보증을 보완합니다. 청원인의 보증서 제출 의무는 그대로입니다.']],
  ]),
  question('us-sponsor-evidence', financial, [
    'A sponsor signs Form I-864 and is preparing supporting records on past income. Which record fits that task?',
    '재정 보증인이 I-864에 서명한 뒤 과거 소득을 뒷받침할 자료를 준비합니다. 여기에 맞는 서류는 무엇인가요?',
  ], 1, [
    [['A copy of the applicant’s visa interview appointment', '신청인의 비자 면접 예약서 사본'], ['The appointment records interview scheduling. It does not substantiate the sponsor’s income.', '예약서는 면접 일정을 확인하는 서류이며 보증인의 소득을 뒷받침하지 않습니다.']],
    [['The sponsor’s IRS tax transcript for the most recent tax year', '가장 최근 과세연도의 보증인 미국 국세청(IRS) 세금 신고 내역 증명서'], ['The State Department identifies a recent IRS tax transcript as evidence when the sponsor submits the affidavit.', '미 국무부는 보증서를 제출할 때 최근 IRS 세금 신고 내역 증명서를 소득 증빙으로 안내합니다.']],
    [['A handwritten list of the applicant’s expected travel expenses', '신청인의 예상 여행 경비를 손으로 적은 목록'], ['An estimate of future expenses does not verify what the sponsor earned in the tax year.', '미래 경비의 추정치는 해당 과세연도에 보증인이 올린 소득을 증명하지 않습니다.']],
  ]),
  question('us-ds260-applicants', ds260, [
    'A principal applicant and a family member who is eligible to immigrate with them are preparing the visa applications in CEAC. How should they handle the DS-260?',
    '주신청인과 함께 이민할 자격이 있는 가족이 CEAC에서 비자 신청서를 준비합니다. DS-260은 어떻게 작성하나요?',
  ], 0, [
    [['Each completes an individual DS-260.', '두 사람 모두 각자의 DS-260을 작성한다.'], ['Each qualified person immigrating with the principal applicant completes an application for their own immigrant visa.', '주신청인과 함께 이민할 자격이 있는 사람도 자신의 이민비자를 위해 별도의 신청서를 작성합니다.']],
    [['They submit one shared DS-260 in the principal applicant’s name.', '주신청인 명의의 DS-260 한 부를 함께 제출한다.'], ['A shared case can have more than one applicant. Each qualified applicant must complete their own form.', '한 사건에 신청인이 여러 명일 수 있지만 자격을 갖춘 신청인은 각자 서식을 작성해야 합니다.']],
    [['The financial sponsor completes a single DS-260 for the family.', '재정 보증인이 가족을 위해 DS-260 한 부만 작성한다.'], ['The DS-260 records an individual visa application. It serves a different purpose from the sponsor’s financial paperwork.', 'DS-260은 개인별 비자 신청서입니다. 보증인이 내는 재정 보증 서류와 목적이 다릅니다.']],
  ]),
  question('us-ds260-confirmation', ds260, [
    'A learner can see their submitted DS-260 in CEAC and is sorting the pages to print for the appointment. Which page from that form does State Department guidance tell them to bring?',
    '신청인이 CEAC에서 제출한 DS-260을 확인하고 면접용으로 인쇄할 페이지를 고릅니다. 미 국무부는 이 신청서와 관련해 무엇을 가져가라고 하나요?',
  ], 2, [
    [['Only the first page of the unfinished draft', '작성 중인 초안의 첫 쪽만'], ['A draft is not the record generated after submission.', '초안은 제출 후 발급되는 확인 서류가 아닙니다.']],
    [['Only the NVC fee payment receipt', 'NVC 납부 영수증만'], ['The receipt records payment and is not the confirmation for the submitted DS-260.', '납부 영수증은 결제 기록이며 DS-260을 제출했다는 확인 페이지는 아닙니다.']],
    [['The submission confirmation page from CEAC', 'CEAC에서 출력한 제출 확인 페이지'], ['The instructions say to print the DS-260 confirmation page after submitting the form and take that page to the interview.', '안내는 DS-260 제출 후 확인 페이지를 인쇄해 면접에 가져가도록 합니다.']],
  ]),
  question('us-document-authority', civil, [
    'An applicant is comparing two versions of a required civil document from the same country. Where should they verify which issuing authority and version the State Department accepts?',
    '신청인이 같은 나라의 필수 신분관계 서류 두 종류를 비교하고 있습니다. 미 국무부가 인정하는 발급 기관과 서류 유형은 어디서 확인하나요?',
  ], 0, [
    [['The country’s entry in the State Department civil-document guidance', '미 국무부 신분관계 서류 안내의 해당 국가 항목'], ['The country-specific guidance identifies the acceptable document and the competent issuing authority.', '국가별 안내에서 인정되는 서류와 발급 권한을 가진 기관을 확인할 수 있습니다.']],
    [['The Visa Bulletin’s final action date chart', '비자 게시판의 최종 조치 기준일 표'], ['That chart concerns visa availability. It does not tell applicants which authority issues a civil record.', '이 표는 비자 번호 배정 가능 여부에 관한 것이며 신분관계 기록의 발급 기관을 안내하지 않습니다.']],
    [['The instructions for the sponsor’s tax transcript', '보증인 세금 신고 내역 증명서 안내'], ['Tax evidence supports the sponsor’s finances. It cannot establish what form a foreign civil document should take.', '세금 증빙은 보증인의 재정 상태를 뒷받침합니다. 외국 신분관계 서류의 인정 유형을 정하지는 않습니다.']],
  ]),
  question('us-certified-translation', civil, [
    'A required record is written in neither English nor an official language of the country where the applicant is applying. Under the general State Department document instructions, what should accompany it?',
    '필수 서류가 영어나 신청국의 공식 언어로 작성되어 있지 않습니다. 미 국무부의 일반 서류 안내에 따르면 무엇을 함께 준비해야 하나요?',
  ], 1, [
    [['An unsigned summary written by a relative', '친척이 서명 없이 작성한 요약문'], ['An unsigned summary does not certify the accuracy of a translation or the translator’s ability to provide it.', '서명 없는 요약문은 번역의 정확성이나 번역인의 번역 능력을 확인해 주지 않습니다.']],
    [['A certified translation with the translator’s signed statement', '번역인의 서명 진술이 포함된 인증 번역문'], ['The statement confirms that the translation is accurate and that the translator is competent to translate.', '이 진술은 번역이 정확하며 번역인이 해당 번역을 할 능력이 있음을 확인합니다.']],
    [['Only a glossary of the terms on the document', '서류에 쓰인 용어 목록만'], ['A glossary may explain individual words, but it does not provide the required certified translation of the record.', '용어 목록은 개별 단어를 설명할 수 있지만 서류 전체의 필수 인증 번역을 대신하지 못합니다.']],
  ]),
  question('us-multipage-scan', scan, [
    'A completed I-864 has several pages and will be submitted electronically. How should the applicant group the pages of this one document?',
    '작성을 마친 I-864가 여러 쪽이고 전자 제출할 예정입니다. 이 서류 한 부의 여러 쪽을 어떻게 묶어야 하나요?',
  ], 2, [
    [['Upload each page as a separate document entry.', '각 쪽을 별개의 서류 항목으로 업로드한다.'], ['The scanning instructions treat the pages of one I-864 as a single document to upload.', '스캔 안내에 따르면 I-864 한 부의 여러 쪽은 업로드할 때 하나의 서류로 취급합니다.']],
    [['Upload only the signed page.', '서명한 쪽만 올린다.'], ['The signature page alone leaves out other information in the form.', '서명한 쪽만 제출하면 서식의 나머지 정보가 빠집니다.']],
    [['Scan the entire I-864 and upload the pages together as one file.', 'I-864 전체를 스캔하고 모든 쪽을 파일 하나로 올린다.'], ['The guidance asks for a multi-page document such as an I-864 to be uploaded as a single file.', '안내는 I-864처럼 여러 쪽으로 된 서류를 하나의 파일로 올리도록 합니다.']],
  ]),
  question('us-ceac-submit-step', submit, [
    'The family has uploaded every required scan to CEAC, and the Submit Documents control is now enabled. What step puts the electronic case in line for NVC document review?',
    '가족이 필수 스캔본을 모두 CEAC에 올렸고 ‘서류 제출’ 버튼이 활성화됐습니다. 무엇을 해야 NVC 서류 심사 대기열에 들어가나요?',
  ], 0, [
    [['Use Submit Documents in CEAC.', 'CEAC에서 ‘서류 제출’을 누른다.'], ['Uploading prepares the file. The submission action puts it in line for NVC review.', '업로드로 서류를 올려 둔 뒤 제출 버튼을 눌러야 NVC 심사 대기열에 들어갑니다.']],
    [['Leave the files uploaded and wait without submitting.', '파일을 올려 둔 채 제출하지 않고 기다린다.'], ['Files stored in CEAC are not placed in line for review until the case is submitted.', 'CEAC에 저장된 파일은 사건을 제출하기 전까지 심사 대기열에 들어가지 않습니다.']],
    [['Mail every original record to NVC to activate the submission.', '제출을 활성화하려고 원본을 모두 NVC에 우편으로 보낸다.'], ['This case uses electronic submission. The State Department advises applicants not to send original documents to NVC.', '이 사건은 전자 제출 방식입니다. 미 국무부는 NVC에 원본을 우편으로 보내지 말라고 안내합니다.']],
  ]),
  question('us-ceac-doc-complete', submit, [
    'NVC confirms that a case is documentarily complete. How should the family interpret that update while waiting to hear about an appointment?',
    'NVC가 사건의 서류 심사가 완료됐다고 안내했습니다. 면접 일정 안내를 기다리는 동안 이 상태를 어떻게 이해해야 하나요?',
  ], 1, [
    [['The visa has been approved and an interview is unnecessary.', '비자가 승인되어 면접이 필요 없다.'], ['Documentary completion concerns receipt of the required fees, application and supporting records. Visa eligibility has not been decided by this update.', '서류 심사 완료는 필요한 수수료, 신청서와 증빙 서류가 갖춰졌다는 뜻입니다. 이 통보만으로 비자 발급 자격이 결정되지는 않습니다.']],
    [['The required file is complete at NVC. Interview scheduling is a separate step.', 'NVC에 필요한 서류가 갖춰졌다. 면접 일정 배정은 별도 단계다.'], ['After confirming completion, NVC works with the relevant embassy or consulate on scheduling. A completion notice does not give a guaranteed date.', '완료를 확인한 뒤 NVC는 해당 대사관 또는 영사관과 일정을 조율합니다. 서류 완료 통보가 면접 날짜를 보장하지는 않습니다.']],
    [['The family must immediately restart by filing a new petition.', '가족이 즉시 새 청원을 내서 처음부터 다시 시작해야 한다.'], ['This notice marks progress on the existing case. It is not a request for a new petition.', '이 통보는 기존 사건의 진행 상황을 알리며 새 청원을 요청하는 것이 아닙니다.']],
  ]),
  question('us-ceac-correction', submit, [
    'NVC asks for a clearer version of an uploaded civil record. The applicant has a readable replacement. How should they return the corrected file for review?',
    'NVC가 올린 신분관계 서류의 더 선명한 파일을 요청했습니다. 신청인에게 읽을 수 있는 대체 파일이 있습니다. 수정한 파일을 어떻게 다시 심사에 올리나요?',
  ], 2, [
    [['Keep the old file in CEAC and show the replacement only after arriving in the United States.', 'CEAC에는 기존 파일을 두고 미국 도착 뒤에만 대체 파일을 보여 준다.'], ['NVC asked for a correction during document review. Waiting until U.S. arrival does not respond to that request.', 'NVC는 서류 심사 중에 수정을 요청했습니다. 미국 도착까지 기다리면 그 요청에 응답하지 않은 상태입니다.']],
    [['Replace the file and leave it uploaded without resubmitting.', '파일을 바꾸고 올린 상태에서 재제출하지 않는다.'], ['Replacing the file is the correction step. NVC also needs the electronic case to be submitted for another review.', '파일 교체는 수정 단계입니다. NVC가 다시 심사하려면 전자 사건을 재제출해야 합니다.']],
    [['Correct the record in CEAC as instructed and submit the case for another review.', '안내대로 CEAC의 서류를 수정하고 다시 심사받도록 제출한다.'], ['The Department of State asks applicants to follow the correction instructions and then use Submit Documents again.', '미 국무부는 수정 안내를 따른 뒤 ‘서류 제출’을 다시 누르도록 안내합니다.']],
  ]),
  question('us-221g-request', refusal, [
    'After an immigrant visa interview, a refusal notice under section 221(g) lists one missing record and gives consulate-specific delivery instructions. What should the applicant do next in this scenario?',
    '이민비자 면접 후 받은 221(g)조에 따른 발급 거절 통지서에 누락 서류 한 건과 해당 영사관의 제출 방법이 적혀 있습니다. 이 사례에서 신청인의 다음 단계는 무엇인가요?',
  ], 0, [
    [['Provide the requested record using the method stated in the notice.', '통지서에 적힌 방법으로 요청 서류를 제출한다.'], ['When a consular officer requests more evidence under 221(g), a complete response lets the officer reconsider the case. It does not guarantee issuance.', '영사가 221(g)조에 따라 추가 증빙을 요청했다면 빠짐없이 응답해 재심사를 받을 수 있습니다. 비자 발급이 보장되지는 않습니다.']],
    [['Travel using the notice while awaiting a visa.', '비자를 기다리는 동안 그 통지서로 여행한다.'], ['A refusal notice is not a visa and cannot serve as one for travel.', '발급 거절 통지서는 비자가 아니며 여행 시 비자를 대신할 수 없습니다.']],
    [['Ignore the listed document and automatically submit a new family petition.', '요청 서류를 무시하고 무조건 새 가족 청원을 낸다.'], ['A new petition does not supply the evidence the consulate asked for in the current visa case.', '새 청원은 기존 비자 사건에서 영사관이 요청한 증빙을 제공하지 못합니다.']],
  ]),
  question('us-issued-visa-details', afterInterview, [
    'An applicant receives the passport with their immigrant visa inside. The visa shows a different birth date from the passport. What action fits the State Department’s guidance?',
    '신청인이 이민비자가 붙은 여권을 돌려받았습니다. 비자에 적힌 생년월일과 여권상의 생년월일이 다릅니다. 미 국무부 안내에 맞는 행동은 무엇인가요?',
  ], 1, [
    [['Change the date on the visa by hand.', '비자의 날짜를 손으로 고친다.'], ['The applicant must raise the error with the issuing office. A handwritten change does not correct the agency record.', '신청인은 발급 기관에 오류를 알려야 합니다. 비자에 손으로 고친 날짜는 기관의 기록을 정정하지 못합니다.']],
    [['Contact the issuing embassy or consulate promptly.', '비자를 발급한 대사관이나 영사관에 신속히 연락한다.'], ['The guidance asks applicants to check the printed visa information and contact the issuing post promptly if it contains an error.', '안내에 따르면 인쇄된 비자 정보를 확인하고 오류가 있으면 발급한 공관에 신속히 연락해야 합니다.']],
    [['Wait for the Green Card to arrive and correct both records then.', '실물 영주권 카드가 도착할 때까지 기다린 뒤 두 기록을 고친다.'], ['The error is already visible on the visa and should be reported to its issuer before relying on the incorrect document.', '비자에 오류가 이미 드러났으므로 잘못된 서류를 사용하기 전에 발급 공관에 알려야 합니다.']],
  ]),
];

const archives = 'https://www.archives.gov';
const constitution = archives + '/founding-docs/constitution-transcript';
const rights = archives + '/founding-docs/bill-of-rights-transcript';
const amendments = archives + '/founding-docs/amendments-11-27';
const branches = 'https://www.usa.gov/branches-of-government';
const electors = archives + '/electoral-college/about';
const federalist = 'https://guides.loc.gov/federalist-papers/introduction';
const louisiana = archives + '/milestone-documents/louisiana-purchase-treaty';
const emancipation = archives + '/milestone-documents/emancipation-proclamation';
const abolition = archives + '/milestone-documents/13th-amendment';
const suffrage = archives + '/milestone-documents/19th-amendment';
const civilRights = archives + '/milestone-documents/civil-rights-act';
const flag = 'https://www.govinfo.gov/content/pkg/GOVPUB-GP-8a798af878c0175bd9349a1cb2083e15/html/GOVPUB-GP-8a798af878c0175bd9349a1cb2083e15.htm';
const liberty = 'https://www.nps.gov/stli/learn/statue-of-liberty-facts.htm';

export const usCivicsSources = [
  { label: 'National Archives · Constitution transcript', url: constitution },
  { label: 'National Archives · Bill of Rights transcript', url: rights },
  { label: 'National Archives · Amendments 11–27', url: amendments },
  { label: 'USAGov · Branches of government', url: branches },
  { label: 'National Archives · Electoral College', url: electors },
  { label: 'Library of Congress · Federalist Papers', url: federalist },
  { label: 'National Archives · Louisiana Purchase Treaty', url: louisiana },
  { label: 'National Archives · Emancipation Proclamation', url: emancipation },
  { label: 'National Archives · Thirteenth Amendment', url: abolition },
  { label: 'National Archives · Nineteenth Amendment', url: suffrage },
  { label: 'National Archives · Civil Rights Act of 1964', url: civilRights },
  { label: 'U.S. Government Publishing Office · U.S. flag', url: flag },
  { label: 'National Park Service · Statue of Liberty', url: liberty },
];

export const usCivicsQuestions: ImmigrationPracticeQuestion[] = [
  question('usc-veto-override', constitution, [
    'The president returns an ordinary bill to Congress with objections. House and Senate members still want it to become law. Which action can they take on the returned bill?',
    '대통령이 일반 법안에 이의를 제기하며 의회로 돌려보냈습니다. 하원과 상원 의원들은 여전히 법안이 법률이 되기를 원합니다. 반환된 법안에 대해 어떤 조치를 취할 수 있나요?',
  ], 2, [
    [['Ask the Cabinet to sign the bill in place of the president.', '각료들에게 대통령 대신 법안에 서명하라고 요청한다.'], ['The Cabinet does not take the president’s place in the constitutional process for approving a bill.', '법안 승인에 관한 헌법 절차에서 각료들이 대통령을 대신하지는 않습니다.']],
    [['Pass it again with an ordinary majority in the House alone.', '하원에서만 통상적인 과반수로 다시 통과시킨다.'], ['One chamber cannot override a veto by itself. The required vote is higher than an ordinary majority.', '한 의회만으로는 거부권을 무효화할 수 없고, 필요한 찬성 비율도 통상적인 과반수보다 높습니다.']],
    [['Vote to override the veto with two-thirds support in each chamber.', '하원과 상원에서 각각 3분의 2 찬성으로 거부권을 무효화한다.'], ['Article I allows Congress to override the president’s veto if both the House and Senate reach the required two-thirds vote.', '헌법 제1조에 따라 하원과 상원이 각각 필요한 3분의 2 찬성을 얻으면 대통령의 거부권을 무효화할 수 있습니다.']],
  ]),
  question('usc-petition-right', rights, [
    'Neighborhood residents sign a letter asking city officials to fix a dangerous crossing. Which First Amendment freedom best matches their action?',
    '주민들이 위험한 횡단보도를 개선해 달라고 시청에 보내는 편지에 서명했습니다. 이 행동에 가장 잘 해당하는 수정헌법 제1조의 자유는 무엇인가요?',
  ], 1, [
    [['Freedom of the press', '언론의 자유'], ['Press freedom protects publishing and reporting. The residents are directly asking the government to address a problem.', '언론의 자유는 보도와 출판을 보호합니다. 이 주민들은 정부에 문제 해결을 직접 요청하고 있습니다.']],
    [['The right to petition the government', '정부에 청원할 권리'], ['A signed request asking a government body to address a local problem is an example of petitioning.', '정부 기관에 지역 문제를 해결해 달라고 서명해 요청하는 것은 청원의 한 예입니다.']],
    [['Freedom of religion', '종교의 자유'], ['Religious freedom concerns belief and religious practice. No religious issue is involved in the example.', '종교의 자유는 신앙과 종교 활동에 관한 권리입니다. 이 사례에는 종교 관련 쟁점이 없습니다.']],
  ]),
  question('usc-federal-treaty', constitution, [
    'A classroom sorts government responsibilities by level. Which action belongs at the U.S. federal level under the Constitution?',
    '수업에서 정부의 역할을 연방과 주로 나누어 분류합니다. 헌법에 따라 연방 차원에서 하는 일은 무엇인가요?',
  ], 0, [
    [['Concluding a treaty with another country', '다른 나라와 조약을 체결하는 일'], ['The Constitution gives the national government treaty-making authority, with roles for the president and Senate.', '헌법은 연방정부에 조약 체결 권한을 부여하고 대통령과 상원이 각각 그 절차에 참여하도록 합니다.']],
    [['Setting the state’s driver licensing rules', '주의 운전면허 규정을 정하는 일'], ['States generally administer their own driver licensing systems. That is different from negotiating a treaty.', '운전면허 제도는 일반적으로 각 주에서 운영합니다. 국가 간 조약을 맺는 권한과는 다릅니다.']],
    [['Running a local fire department', '지역 소방서를 운영하는 일'], ['A local fire department performs a local public service and does not exercise national treaty authority.', '지역 소방서는 지방 공공서비스를 담당하며 국가의 조약 체결 권한을 행사하지 않습니다.']],
  ]),
  question('usc-presidential-term-limit', amendments, [
    'A timeline shows the same person was elected U.S. president twice. Which amendment explains why that person cannot be elected president a third time?',
    '한 인물이 미국 대통령으로 두 번 선출됐다고 연표에 나옵니다. 그 인물이 세 번째로 대통령에 선출될 수 없는 근거는 어느 헌법 수정조항인가요?',
  ], 2, [
    [['The Nineteenth Amendment', '수정헌법 제19조'], ['The Nineteenth Amendment protects voting rights from denial on account of sex. It does not limit presidential elections.', '제19조는 성별을 이유로 투표권을 제한하지 못하도록 합니다. 대통령 당선 횟수를 제한하는 조항은 아닙니다.']],
    [['The First Amendment', '수정헌법 제1조'], ['The First Amendment protects freedoms such as speech and religion. Presidential election limits appear in a later amendment.', '제1조는 표현과 종교의 자유 등을 보호합니다. 대통령 당선 횟수 제한은 나중에 추가된 조항에 규정돼 있습니다.']],
    [['The Twenty-second Amendment', '수정헌법 제22조'], ['The Twenty-second Amendment limits election to the presidency. A person already elected to it twice cannot be elected a third time.', '제22조는 대통령에 선출될 수 있는 횟수를 제한합니다. 이미 두 번 선출된 사람은 세 번째로 선출될 수 없습니다.']],
  ]),
  question('usc-cabinet-advice', branches, [
    'The president asks senior department heads for advice on coordinating a federal response. Which group fits that advisory role?',
    '대통령이 연방 차원의 대응을 조율하기 위해 행정부 각 부처 장관에게 조언을 구합니다. 이 자문 역할을 하는 집단은 무엇인가요?',
  ], 0, [
    [['The president’s Cabinet', '대통령의 내각'], ['Cabinet members advise the president. Their responsibilities include leading executive departments.', '내각은 대통령에게 자문합니다. 구성원 중에는 행정부 부처를 이끄는 장관이 있습니다.']],
    [['A federal trial jury', '연방 재판의 배심원단'], ['A trial jury considers evidence in a case. It does not advise the president on coordinating agencies.', '배심원단은 소송 사건의 증거를 검토합니다. 정부 기관을 조율하는 문제로 대통령에게 자문하지 않습니다.']],
    [['The Electoral College', '대통령 선거인단'], ['Presidential electors cast votes in the election process. They are not the president’s department advisers.', '대통령 선거인은 대통령 선출 과정에서 투표합니다. 행정부 부처 업무를 자문하는 집단은 아닙니다.']],
  ]),
  question('usc-electors-step', electors, [
    'A voter education chart has two stages: people vote in the presidential election in their state, then another group meets to cast votes for president and vice president. Who casts the votes in the second stage?',
    '유권자 교육 자료에는 대통령 선거의 두 단계가 나옵니다. 먼저 각 주에서 유권자가 투표하고, 이어서 다른 집단이 모여 대통령과 부통령에게 표를 던집니다. 두 번째 단계의 투표자는 누구인가요?',
  ], 1, [
    [['The members of the Supreme Court', '연방대법원 대법관들'], ['Supreme Court justices decide cases. They do not cast the electoral votes described here.', '연방대법관은 사건을 심리하고 판결합니다. 이 사례에서 말하는 선거인 투표를 하지 않습니다.']],
    [['The electors selected through the state election process', '주 단위 선거 절차에 따라 정해진 대통령 선거인들'], ['The two stages distinguish the general election from the Electoral College vote for president and vice president.', '두 단계는 일반 유권자의 투표와 대통령·부통령을 선출하는 선거인단 투표를 구분합니다.']],
    [['The Cabinet secretaries from every executive department', '행정부 각 부처 장관들'], ['Cabinet secretaries serve in the executive branch. Their job does not make them the presidential electors for the states.', '장관은 행정부에서 일합니다. 장관직을 맡았다는 이유로 주의 대통령 선거인이 되는 것은 아닙니다.']],
  ]),
  question('usc-senate-confirmation', constitution, [
    'The president nominates someone for a seat on the U.S. Supreme Court. Which body normally gives or withholds consent for that nomination?',
    '대통령이 연방대법관 후보를 지명했습니다. 통상 어느 기관이 그 지명에 대한 동의 여부를 결정하나요?',
  ], 2, [
    [['The House of Representatives', '연방 하원'], ['The House has its own constitutional duties, but this appointment process calls for Senate consent.', '하원에는 고유한 헌법상 역할이 있지만 이 임명 절차에서는 상원의 동의가 필요합니다.']],
    [['The Supreme Court itself', '연방대법원 자체'], ['Sitting justices do not give the constitutional consent for appointing another justice.', '현직 대법관들이 새 대법관 임명에 필요한 헌법상 동의를 하는 것은 아닙니다.']],
    [['The U.S. Senate', '연방 상원'], ['The president nominates Supreme Court justices and the Constitution gives the Senate a role in giving consent to their appointment.', '대통령이 연방대법관 후보를 지명하고, 헌법은 그 임명에 대해 상원에 동의 권한을 부여합니다.']],
  ]),
  question('usc-federalist-purpose', federalist, [
    'A reader finds essays published under the name “Publius” while states were debating the new Constitution. What were these essays trying to persuade readers to support?',
    '새 헌법을 놓고 각 주가 토론하던 시기에 ‘Publius’라는 이름으로 발표된 글을 발견했습니다. 이 글들은 독자에게 무엇을 지지하라고 설득했나요?',
  ], 0, [
    [['Ratification of the proposed U.S. Constitution', '제안된 미국 헌법의 비준'], ['Hamilton, Madison and Jay wrote the essays to defend the proposed Constitution and make the case for ratification.', '해밀턴, 매디슨, 제이는 제안된 헌법의 내용을 옹호하고 비준을 설득하는 글을 썼습니다.']],
    [['America’s entry into World War I', '미국의 제1차 세계대전 참전'], ['The essays date to the founding era, long before World War I.', '이 글들은 제1차 세계대전보다 훨씬 앞선 미국 건국기에 쓰였습니다.']],
    [['Reopening negotiations for the Louisiana Purchase', '루이지애나 매입 협상의 재개'], ['The essays concern how to establish the new constitutional government. They were published before the Louisiana Purchase negotiations.', '이 글들은 새 헌정 체제를 세우는 문제를 다룹니다. 루이지애나 매입 협상보다 앞서 발표됐습니다.']],
  ]),
  question('usc-louisiana-map', louisiana, [
    'An exhibit compares maps before and after an 1803 deal in which France transferred a large region to the United States. What title fits the map change?',
    '한 전시가 1803년 프랑스가 넓은 지역을 미국에 넘긴 거래의 전후 지도를 비교합니다. 이 지도 변화에 어떤 제목이 맞나요?',
  ], 2, [
    [['Alaska Purchase', '알래스카 매입'], ['Alaska was acquired from Russia much later. France was the seller in the 1803 transaction.', '알래스카는 훨씬 뒤에 러시아로부터 매입했습니다. 1803년 거래에서 판매국은 프랑스였습니다.']],
    [['Annexation of Texas', '텍사스 합병'], ['Texas joined the United States decades after 1803. That event was not a purchase from France.', '텍사스는 1803년보다 수십 년 뒤에 미국에 편입됐습니다. 프랑스로부터 매입한 사건이 아닙니다.']],
    [['Louisiana Purchase', '루이지애나 매입'], ['In 1803 the United States acquired the Louisiana territory from France, greatly increasing the area of the country.', '미국은 1803년 프랑스로부터 루이지애나 영토를 매입해 국토를 크게 넓혔습니다.']],
  ]),
  question('usc-emancipation-scope', emancipation, [
    'A learner writes that Abraham Lincoln’s 1863 proclamation applied to every place in the country equally. Which revision makes that statement more accurate?',
    '한 학습자가 에이브러햄 링컨의 1863년 포고령이 미국 전역에 똑같이 적용됐다고 적었습니다. 어떻게 고치면 더 정확한가요?',
  ], 1, [
    [['It applied only to states that had stayed in the Union.', '연방에 남아 있던 주에만 적용됐다.'], ['The proclamation targeted areas in rebellion. Its scope did not generally extend to loyal slave states.', '포고령은 반란 상태의 지역을 대상으로 했습니다. 연방에 남아 있던 노예제 주 전반에는 적용되지 않았습니다.']],
    [['It declared enslaved people in designated areas in rebellion free.', '지정된 반란 지역에서 노예 상태에 있던 사람들의 자유를 선언했다.'], ['The proclamation identified the areas to which it applied, including exceptions. It did not abolish slavery nationwide by itself.', '포고령은 적용 지역과 예외를 명시했습니다. 포고령 자체로 전국의 노예제가 폐지된 것은 아닙니다.']],
    [['It took effect after the war ended and amended the Constitution.', '전쟁이 끝난 뒤 효력이 생겼으며 헌법을 개정했다.'], ['The Emancipation Proclamation was a wartime presidential action in 1863, not a constitutional amendment.', '노예해방선언은 1863년 전쟁 중 대통령이 내린 조치였으며 헌법 수정조항은 아니었습니다.']],
  ]),
  question('usc-abolition-amendment', abolition, [
    'A museum label needs the constitutional change that abolished slavery nationwide after the Civil War, with an exception for punishment for crime after conviction. Which amendment belongs on the label?',
    '한 박물관이 남북전쟁 이후 전국에서 노예제를 폐지하고 유죄 판결을 받은 범죄에 대한 처벌의 경우를 예외로 둔 헌법 개정을 소개하려 합니다. 어느 수정조항인가요?',
  ], 0, [
    [['The Thirteenth Amendment', '수정헌법 제13조'], ['The Thirteenth Amendment prohibited slavery and involuntary servitude, except as punishment for crime after conviction.', '제13조는 유죄 판결을 받은 범죄에 대한 처벌을 제외하고 노예제와 비자발적 노역을 금지했습니다.']],
    [['The Fifteenth Amendment', '수정헌법 제15조'], ['The Fifteenth Amendment addresses denial of voting rights on grounds such as race. Nationwide abolition appears in the Thirteenth.', '제15조는 인종 등을 이유로 투표권을 제한하지 못하도록 합니다. 전국적 노예제 폐지는 제13조에 규정돼 있습니다.']],
    [['The Twenty-fourth Amendment', '수정헌법 제24조'], ['The Twenty-fourth Amendment concerns the use of poll taxes in federal elections. It did not abolish slavery.', '제24조는 연방 선거에서의 투표세에 관한 내용이며 노예제를 폐지한 조항이 아닙니다.']],
  ]),
  question('usc-suffrage-sex', suffrage, [
    'A local history exhibit covers the constitutional change that barred governments from denying citizens the vote based on sex. Which document should the curator cite?',
    '지역 역사 전시에서 정부가 시민의 투표권을 성별을 이유로 제한하지 못하도록 한 헌법 개정을 다룹니다. 어떤 문서를 인용해야 하나요?',
  ], 2, [
    [['The Twenty-sixth Amendment', '수정헌법 제26조'], ['The Twenty-sixth Amendment protects eligible citizens aged 18 or older against age-based denial of the vote. Sex-based denial is covered by a different amendment.', '제26조는 투표 자격이 있는 만 18세 이상 시민의 투표권을 나이 때문에 제한하지 못하도록 합니다. 성별을 근거로 제한하는 문제는 다른 조항이 다룹니다.']],
    [['The Seventeenth Amendment', '수정헌법 제17조'], ['The Seventeenth Amendment provides for direct election of U.S. senators. It does not establish the protection described in the exhibit.', '제17조는 연방 상원의원의 직접 선거를 규정합니다. 전시에 나오는 투표권 보호를 규정한 조항은 아닙니다.']],
    [['The Nineteenth Amendment', '수정헌법 제19조'], ['The amendment protects the vote against denial or restriction on account of sex by the United States or any state.', '이 조항은 연방이나 어느 주도 성별을 이유로 투표권을 부정하거나 제한하지 못하도록 합니다.']],
  ]),
  question('usc-civil-rights-public', civilRights, [
    'A timeline of the civil rights movement needs a federal law that prohibited racial discrimination in covered public accommodations such as many hotels. Which entry fits?',
    '민권운동 연표에 여러 호텔 등 법 적용 대상인 공중 이용 시설에서 인종 차별을 금지한 연방법을 넣으려 합니다. 어느 법이 해당하나요?',
  ], 1, [
    [['The Louisiana Purchase Treaty', '루이지애나 매입 조약'], ['This treaty transferred territory from France. It did not address discrimination in accommodations.', '이 조약은 프랑스의 영토를 넘기는 내용입니다. 숙박시설 차별에 관한 조항은 아닙니다.']],
    [['The Civil Rights Act of 1964', '1964년 민권법'], ['Title II of the Act bans discrimination based on race and other listed grounds in covered public accommodations.', '이 법의 제2편은 법 적용 대상인 공중 이용 시설에서 인종 등 열거된 사유에 따른 차별을 금지합니다.']],
    [['The Twenty-second Amendment', '수정헌법 제22조'], ['This amendment limits the number of times a person may be elected president. It does not regulate public accommodations.', '이 조항은 대통령에 선출될 수 있는 횟수를 제한합니다. 공중 이용 시설을 규율하지 않습니다.']],
  ]),
  question('usc-flag-stripes', flag, [
    'A student wonders why the stripes on the modern U.S. flag do not increase whenever a new state joins. What do the stripes commemorate?',
    '학생이 새 주가 생길 때마다 지금의 미국 국기 줄무늬가 늘어나지 않는 이유를 궁금해합니다. 줄무늬는 무엇을 기리는 것인가요?',
  ], 0, [
    [['The original thirteen colonies', '당시의 열세 식민지'], ['The thirteen stripes commemorate the original colonies that became the first states.', '열세 줄의 줄무늬는 최초의 주가 된 열세 식민지를 기립니다.']],
    [['The original federal courts', '최초의 연방법원들'], ['The stripes refer to the colonies that became the first states. They do not count courts.', '줄무늬는 최초의 주가 된 식민지를 가리키며 법원의 수를 뜻하지 않습니다.']],
    [['The departments represented in the Cabinet', '내각을 구성하는 각 부처'], ['The number of departments can change, but the stripes refer to a fixed founding-era group of colonies.', '부처 수는 달라질 수 있지만 줄무늬는 건국기의 정해진 식민지 집단을 뜻합니다.']],
  ]),
  question('usc-liberty-harbor', liberty, [
    'A traveler wants to visit the Statue of Liberty on the island where it stands. Which waterway should they look for on the map?',
    '여행자가 자유의 여신상이 서 있는 섬을 직접 방문하려 합니다. 지도에서 어느 수역을 찾아야 하나요?',
  ], 2, [
    [['San Francisco Bay', '샌프란시스코 만'], ['San Francisco Bay is on the Pacific coast. The statue stands in New York Harbor.', '샌프란시스코 만은 태평양 연안에 있습니다. 자유의 여신상은 뉴욕항에 있습니다.']],
    [['The Potomac River in Washington, D.C.', '워싱턴 D.C.의 포토맥강'], ['The capital has many national monuments, but Liberty Island is not in Washington, D.C.', '미국의 수도에는 국립 기념물이 많지만 리버티섬은 워싱턴 D.C.에 있지 않습니다.']],
    [['New York Harbor', '뉴욕항'], ['The statue stands on Liberty Island in New York Harbor.', '자유의 여신상은 뉴욕항의 리버티섬에 서 있습니다.']],
  ]),
];
